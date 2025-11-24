import React from 'react';

function CorporateTemplate({ data }) {
    return (
        <div className="corporate-template">
            <div className="corporate-header">
                <div className="corporate-name-box">
                    <h1 className="corporate-name">{data.fullName || 'Your Name'}</h1>
                    <p className="corporate-contact">{data.email || 'email@example.com'}</p>
                </div>
            </div>

            <div className="corporate-body">
                <div className="corporate-section">
                    <h3 className="corporate-title">Executive Summary</h3>
                    <p>{data.summary || 'Corporate summary...'}</p>
                </div>

                {data.experience && data.experience.length > 0 && (
                    <div className="corporate-section">
                        <h3 className="corporate-title">Work History</h3>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="corporate-item">
                                <div className="corporate-item-header">
                                    <span className="corporate-role">{exp.title}</span>
                                    <span className="corporate-date">{exp.dates}</span>
                                </div>
                                <div className="corporate-company">{exp.company}</div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.projects && data.projects.length > 0 && (
                    <div className="corporate-section">
                        <h3 className="corporate-title">Projects</h3>
                        {data.projects.map(proj => (
                            <div key={proj.id} className="corporate-item">
                                <div className="corporate-item-header">
                                    <span className="corporate-role">{proj.title}</span>
                                    {proj.link && <span className="corporate-date">{proj.link}</span>}
                                </div>
                                <p>{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                <div className="corporate-row">
                    <div className="corporate-half">
                        {data.education && data.education.length > 0 && (
                            <>
                                <h3 className="corporate-title">Education</h3>
                                {data.education.map(edu => (
                                    <div key={edu.id} className="corporate-item">
                                        <div className="corporate-role">{edu.degree}</div>
                                        <div>{edu.school}</div>
                                        <div className="corporate-date">{edu.dates}</div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>

                    <div className="corporate-half">
                        {data.skills && (
                            <div style={{ marginBottom: '2rem' }}>
                                <h3 className="corporate-title">Skills</h3>
                                <p>{data.skills}</p>
                            </div>
                        )}

                        {data.languages && data.languages.length > 0 && (
                            <div>
                                <h3 className="corporate-title">Languages</h3>
                                <p>{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CorporateTemplate;
