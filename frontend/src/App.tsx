import { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import FileUpload from './components/FileUpload'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [file, setFile] = useState<File | null>(null)

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile)
    console.log("File selected:", selectedFile.name)
    // In a real app, we'd upload here. For now, we simulate success after a delay or just show state.
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'upload':
        return (
          <div className="upload-container">
            <div className="section-header">
              <h2 className="section-title">New Extraction</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Upload a geotechnical report (PDF) to extract UCS data.</p>
            </div>
            {!file ? (
              <FileUpload onFileSelect={handleFileSelect} />
            ) : (
              <div className="processing-view">
                <div style={{ textAlign: 'center', padding: '4rem' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
                  <h3>Processing {file.name}...</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Extracting graph data and analyzing curves.</p>

                  <button
                    className="nav-item"
                    style={{ marginTop: '2rem', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                    onClick={() => setFile(null)}
                  >
                    Cancel / Upload New
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      default:
        return (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <h2>Work in Progress</h2>
            <p>The {activeTab} module is coming soon.</p>
          </div>
        )
    }
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  )
}

export default App
