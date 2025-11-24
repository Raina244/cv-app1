import React from 'react';

function MinimalistTemplate({ data }) {
    return (
        <div className="minimalist-template">
            <div className="minimalist-header">
                <h1 className="minimalist-name">{data.fullName || 'Your Name'}</h1>
                <p className="minimalist-contact">{data.email || 'email@example.com'}</p>
            </div>

            <div className="minimalist-section">
                <h3 className="minimalist-title">Summary</h3>
                <p>{data.summary || 'Professional summary goes here...'}</p>
            </div>

            {data.skills && (
                <div className="minimalist-section">
                    <h3 className="minimalist-title">Skills</h3>
                    <p>{data.skills}</p>
                </div>
            )}

            {data.experience && data.experience.length > 0 && (
                <div className="minimalist-section">
                    <h3 className="minimalist-title">Experience</h3>
                    {data.experience.map(exp => (
                        <div key={exp.id} className="minimalist-item">
                            <div className="minimalist-item-header">
                                <strong>{exp.title}</strong> at {exp.company}
                                <span className="minimalist-date">{exp.dates}</span>
                            </div>
                            <p>{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education && data.education.length > 0 && (
                <div className="minimalist-section">
                    <h3 className="minimalist-title">Education</h3>
                    {data.education.map(edu => (
                        <div key={edu.id} className="minimalist-item">
                            <div><strong>{edu.degree}</strong>, {edu.school}</div>
                            <div className="minimalist-date">{edu.dates}</div>
                        </div>
                    ))}
                </div>
            )}

            {data.projects && data.projects.length > 0 && (
                <div className="minimalist-section">
                    <h3 className="minimalist-title">Projects</h3>
                    {data.projects.map(proj => (
                        <div key={proj.id} className="minimalist-item">
                            <div className="minimalist-item-header">
                                <strong>{proj.title}</strong>
                                {proj.link && <span className="minimalist-date">{proj.link}</span>}
                            </div>
                            <p>{proj.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.languages && data.languages.length > 0 && (
                <div className="minimalist-section">
                    <h3 className="minimalist-title">Languages</h3>
                    <p>{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}</p>
                </div>
            )}
        </div>
    );
}

export default MinimalistTemplate;
