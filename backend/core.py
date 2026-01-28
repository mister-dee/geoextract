import cv2
import numpy as np
# import pytesseract # Will uncomment when setup is confirmed
# from PIL import Image

class GraphExtractor:
    def __init__(self, image_path):
        self.image_path = image_path
        self.image = cv2.imread(image_path)
        if self.image is None:
            raise ValueError(f"Could not read image at {image_path}")
        self.gray = cv2.cvtColor(self.image, cv2.COLOR_BGR2GRAY)
        self.binary = None
        
    def preprocess(self):
        # Adaptive Thresholding is better for scanned documents with uneven lighting
        self.binary = cv2.adaptiveThreshold(self.gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                          cv2.THRESH_BINARY_INV, 11, 2)
        cv2.imwrite("debug_binary.jpg", self.binary) # DEBUG
        return self.binary

    def detect_axes(self):
        if self.binary is None:
            self.preprocess()
            
        edges = cv2.Canny(self.binary, 50, 150, apertureSize=3)
        cv2.imwrite("debug_edges.jpg", edges) # DEBUG
        
        # Reduced detection threshold and line length to catch axes
        lines = cv2.HoughLinesP(edges, 1, np.pi/180, 50, minLineLength=50, maxLineGap=10)
        
        v_lines = []
        h_lines = []
        
        if lines is not None:
            for line in lines:
                x1, y1, x2, y2 = line[0]
                if abs(x1 - x2) < 10: # Vertical
                    v_lines.append(line[0].tolist())
                elif abs(y1 - y2) < 10: # Horizontal
                    h_lines.append(line[0].tolist())
                    
        return {"vertical": v_lines, "horizontal": h_lines}

if __name__ == "__main__":
    import sys
    try:
        # Default to backend/sample_graph.jpg if running from root
        path = sys.argv[1] if len(sys.argv) > 1 else "backend/sample_graph.jpg"
        extractor = GraphExtractor(path)
        print(f"Processing {path}...")
        axes = extractor.detect_axes()
        print(f"Detected {len(axes['vertical'])} vertical lines and {len(axes['horizontal'])} horizontal lines.")
    except Exception as e:
        print(f"Error: {e}")
