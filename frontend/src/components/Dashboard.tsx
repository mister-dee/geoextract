

const Dashboard = () => {
    const stats = [
        { label: 'Total Extractions', value: '1,284', change: '+12%', color: 'var(--accent-primary)' },
        { label: 'Success Rate', value: '98.5%', change: '+0.5%', color: 'var(--success)' },
        { label: 'Active Projects', value: '12', change: '0', color: 'var(--warning)' },
        { label: 'Storage Used', value: '45 GB', change: '15%', color: 'var(--text-secondary)' },
    ];

    const activities = [
        { id: 1, action: 'Extracted graph from Site_Plan_A.pdf', time: '2 mins ago', status: 'Success' },
        { id: 2, action: 'Updated project settings', time: '1 hour ago', status: 'Info' },
        { id: 3, action: 'Failed extraction on Soil_Report_2023.pdf', time: '3 hours ago', status: 'Failed' },
        { id: 4, action: 'New team member added', time: 'Yesterday', status: 'Info' },
    ];

    return (
        <div className="dashboard-container">
            <div className="section-header">
                <h2 className="section-title">Overview</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Welcome back, here's what's happening today.</p>
            </div>

            <div className="dashboard-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <span className="stat-label">{stat.label}</span>
                        <div className="stat-value">{stat.value}</div>
                        <div style={{ fontSize: '0.85rem', color: stat.change.startsWith('+') ? 'var(--success)' : 'var(--text-secondary)' }}>
                            {stat.change} from last month
                        </div>
                    </div>
                ))}
            </div>

            <div className="section-header">
                <h2 className="section-title">Recent Activity</h2>
            </div>

            <div className="recent-activity">
                {activities.map((activity) => (
                    <div key={activity.id} className="activity-item">
                        <span>{activity.action}</span>
                        <span style={{ fontSize: '0.85rem', opacity: 0.7 }}>{activity.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
