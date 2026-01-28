import type { ReactNode } from 'react';

interface LayoutProps {
    children: ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const Layout = ({ children, activeTab, onTabChange }: LayoutProps) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'projects', label: 'Projects', icon: '📁' },
        { id: 'upload', label: 'New Extraction', icon: '⚡' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="logo-container">
                    <span style={{ fontSize: '1.5rem' }}>🔷</span>
                    <span>GeoExtract</span>
                </div>

                <nav className="nav-menu">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => onTabChange(item.id)}
                        >
                            <span style={{ marginRight: '10px' }}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="user-profile">
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                        JD
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>John Doe</span>
                        <span style={{ fontSize: '0.75rem' }}>Geotech Engineer</span>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                {children}
            </main>
        </div>
    );
};

export default Layout;
