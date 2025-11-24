import React from 'react';

function StartupTemplate({ data }) {
    return (
        <div className="startup-template">
            <div className="startup-header">
                <h1 className="startup-name">{data.fullName || 'Your Name'}</h1>
                <p className="startup-tagline">Innovator & Builder</p>
                <p className="startup-contact">{data.email || 'email@example.com'}</p>
            </div>

            <div className="startup-grid">
                <div className="startup-left">
                    <div className="startup-section">
                        <h3 className="startup-title">About</h3>
                        <p>{data.summary || 'Startup summary...'}</p>
                    </div>

                    {data.skills && (
                        <div className="startup-section">
                            <h3 className="startup-title">Superpowers</h3>
                            <div className="startup-skills">
                                {data.skills.split(',').map((s, i) => (
                                    <span key={i} className="startup-skill-tag">{s.trim()}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {data.languages && data.languages.length > 0 && (
                        <div className="startup-section">
                            <h3 className="startup-title">Languages</h3>
                            <div className="startup-skills">
                                {data.languages.map((l, i) => (
                                    <span key={i} className="startup-skill-tag">{l.language || ''} {l.proficiency ? `(${l.proficiency})` : ''}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="startup-right">
                    {data.experience && data.experience.length > 0 && (
                        <div className="startup-section">
                            <h3 className="startup-title">Track Record</h3>
                            {data.experience.map(exp => (
                                <div key={exp.id} className="startup-item">
                                    <div className="startup-role">{exp.title} @ {exp.company}</div>
                                    <div className="startup-date">{exp.dates}</div>
                                    <p>{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {data.projects && data.projects.length > 0 && (
                        <div className="startup-section">
                            <h3 className="startup-title">Builds</h3>
                            {data.projects.map(proj => (
                                <div key={proj.id} className="startup-item">
                                    <div className="startup-role">{proj.title}</div>
                                    {proj.link && <div className="startup-date">{proj.link}</div>}
                                    <p>{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {data.education && data.education.length > 0 && (
                        <div className="startup-section">
                            <h3 className="startup-title">Background</h3>
                            {data.education.map(edu => (
                                <div key={edu.id} className="startup-item">
                                    <div className="startup-role">{edu.degree}</div>
                                    <div className="startup-school">{edu.school}, {edu.dates}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default StartupTemplate;
