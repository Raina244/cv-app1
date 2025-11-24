import React from 'react';
import { templates } from '../data/templates';
import TemplateCard from '../components/TemplateCard';

function Dashboard() {
    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Choose a Template</h1>
                <p>Select a design to start building your CV.</p>
            </div>
            <div className="templates-grid">
                {templates.map(template => (
                    <TemplateCard key={template.id} template={template} />
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
