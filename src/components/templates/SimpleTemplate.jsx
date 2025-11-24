import React from 'react';

function SimpleTemplate({ data }) {
    return (
        <div className="simple-template">
            <div className="simple-header">
                <h1 className="simple-name">{data.fullName || 'Your Name'}</h1>
                <p>{data.email || 'email@example.com'}</p>
            </div>

            <hr className="simple-line" />

            <div className="simple-section">
                <h3 className="simple-title">SUMMARY</h3>
                <p>{data.summary || 'Simple summary...'}</p>
            </div>

            {data.skills && (
                <div className="simple-section">
                    <h3 className="simple-title">SKILLS</h3>
                    <p>{data.skills}</p>
                </div>
            )}

            {data.experience && data.experience.length > 0 && (
                <div className="simple-section">
                    <h3 className="simple-title">EXPERIENCE</h3>
                    {data.experience.map(exp => (
                        <div key={exp.id} className="simple-item">
                            <div className="simple-row">
                                <strong>{exp.title}</strong>
                                <span>{exp.dates}</span>
                            </div>
                            <div>{exp.company}</div>
                            <p>{exp.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.education && data.education.length > 0 && (
                <div className="simple-section">
                    <h3 className="simple-title">EDUCATION</h3>
                    {data.education.map(edu => (
                        <div key={edu.id} className="simple-item">
                            <div className="simple-row">
                                <strong>{edu.degree}</strong>
                                <span>{edu.dates}</span>
                            </div>
                            <div>{edu.school}</div>
                        </div>
                    ))}
                </div>
            )}

            {data.projects && data.projects.length > 0 && (
                <div className="simple-section">
                    <h3 className="simple-title">PROJECTS</h3>
                    {data.projects.map(proj => (
                        <div key={proj.id} className="simple-item">
                            <div className="simple-row">
                                <strong>{proj.title}</strong>
                                {proj.link && <span>{proj.link}</span>}
                            </div>
                            <p>{proj.description}</p>
                        </div>
                    ))}
                </div>
            )}

            {data.languages && data.languages.length > 0 && (
                <div className="simple-section">
                    <h3 className="simple-title">LANGUAGES</h3>
                    <p>{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}</p>
                </div>
            )}
        </div>
    );
}

export default SimpleTemplate;
