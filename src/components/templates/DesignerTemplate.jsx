import React from 'react';

function DesignerTemplate({ data }) {
    return (
        <div className="designer-template">
            <div className="designer-header">
                <h1 className="designer-name">{data.fullName || 'Your Name'}</h1>
                <p className="designer-contact">{data.email || 'email@example.com'}</p>
            </div>

            <div className="designer-grid">
                <div className="designer-left">
                    <h3 className="designer-title">Profile</h3>
                    <p className="designer-text">{data.summary || 'Designer summary...'}</p>

                    {data.skills && (
                        <>
                            <h3 className="designer-title">Skills</h3>
                            <p className="designer-text">{data.skills}</p>
                        </>
                    )}

                    {data.languages && data.languages.length > 0 && (
                        <>
                            <h3 className="designer-title" style={{ marginTop: '1.5rem' }}>Languages</h3>
                            <p className="designer-text">{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}</p>
                        </>
                    )}
                </div>

                <div className="designer-right">
                    {data.experience && data.experience.length > 0 && (
                        <div className="designer-section">
                            <h3 className="designer-title">Experience</h3>
                            {data.experience.map(exp => (
                                <div key={exp.id} className="designer-item">
                                    <div className="designer-role">{exp.title}</div>
                                    <div className="designer-company">{exp.company} / {exp.dates}</div>
                                    <p className="designer-text">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {data.education && data.education.length > 0 && (
                        <div className="designer-section">
                            <h3 className="designer-title">Education</h3>
                            {data.education.map(edu => (
                                <div key={edu.id} className="designer-item">
                                    <div className="designer-role">{edu.degree}</div>
                                    <div className="designer-company">{edu.school} / {edu.dates}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {data.projects && data.projects.length > 0 && (
                        <div className="designer-section">
                            <h3 className="designer-title">Projects</h3>
                            {data.projects.map(proj => (
                                <div key={proj.id} className="designer-item">
                                    <div className="designer-role">{proj.title}</div>
                                    {proj.link && <div className="designer-company">{proj.link}</div>}
                                    <p className="designer-text">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DesignerTemplate;
