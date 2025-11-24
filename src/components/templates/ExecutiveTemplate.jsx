import React from 'react';

function ExecutiveTemplate({ data }) {
    return (
        <div className="executive-template">
            <div className="executive-header">
                <h1 className="executive-name">{data.fullName || 'Your Name'}</h1>
                <div className="executive-divider"></div>
                <p className="executive-contact">{data.email || 'email@example.com'}</p>
            </div>

            <div className="executive-content">
                <div className="executive-section">
                    <h3 className="executive-title">Professional Profile</h3>
                    <p>{data.summary || 'Executive summary...'}</p>
                </div>

                {data.skills && (
                    <div className="executive-section">
                        <h3 className="executive-title">Core Competencies</h3>
                        <p>{data.skills}</p>
                    </div>
                )}

                {data.experience && data.experience.length > 0 && (
                    <div className="executive-section">
                        <h3 className="executive-title">Professional Experience</h3>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="executive-item">
                                <div className="executive-item-head">
                                    <span className="executive-role">{exp.title}</span>
                                    <span className="executive-company"> | {exp.company}</span>
                                    <span className="executive-date">{exp.dates}</span>
                                </div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.education && data.education.length > 0 && (
                    <div className="executive-section">
                        <h3 className="executive-title">Education</h3>
                        {data.education.map(edu => (
                            <div key={edu.id} className="executive-item">
                                <div className="executive-item-head">
                                    <span className="executive-role">{edu.degree}</span>
                                    <span className="executive-company"> | {edu.school}</span>
                                    <span className="executive-date">{edu.dates}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {data.projects && data.projects.length > 0 && (
                    <div className="executive-section">
                        <h3 className="executive-title">Key Projects</h3>
                        {data.projects.map(proj => (
                            <div key={proj.id} className="executive-item">
                                <div className="executive-item-head">
                                    <span className="executive-role">{proj.title}</span>
                                    {proj.link && <span className="executive-company"> | {proj.link}</span>}
                                </div>
                                <p>{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.languages && data.languages.length > 0 && (
                    <div className="executive-section">
                        <h3 className="executive-title">Languages</h3>
                        <p>{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(' • ')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ExecutiveTemplate;
