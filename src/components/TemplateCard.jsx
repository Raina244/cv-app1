import React from 'react';
import { Link } from 'react-router-dom';

function TemplateCard({ template }) {
    return (
        <div className="template-card">
            <img src={template.thumbnail} alt={template.name} className="template-thumbnail" />
            <div className="template-info">
                <h3>{template.name}</h3>
                <p>{template.description}</p>
                <Link to={`/editor/${template.id}`} className="btn-select">
                    Use Template
                </Link>
            </div>
        </div>
    );
}

export default TemplateCard;
