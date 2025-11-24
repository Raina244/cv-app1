import React from 'react';

function CreativeTemplate({ data }) {
    return (
        <div className="creative-template">
            <div className="creative-sidebar">
                <h1 className="creative-name">{data.fullName || 'Your Name'}</h1>
                <div className="creative-contact">
                    <p>{data.email || 'email@example.com'}</p>
                </div>

                {data.skills && (
                    <div className="creative-skills">
                        <h3>Skills</h3>
                        <p>{data.skills}</p>
                    </div>
                )}

                {data.languages && data.languages.length > 0 && (
                    <div className="creative-skills">
                        <h3>Languages</h3>
                        <p>{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}</p>
                    </div>
                )}
            </div>

            <div className="creative-main">
                <div className="creative-section">
                    <h3 className="creative-title">About Me</h3>
                    <p>{data.summary || 'Creative summary...'}</p>
                </div>

                {data.experience && data.experience.length > 0 && (
                    <div className="creative-section">
                        <h3 className="creative-title">Experience</h3>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="creative-item">
                                <h4>{exp.title}</h4>
                                <div className="creative-company">{exp.company} <span className="creative-date">// {exp.dates}</span></div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.education && data.education.length > 0 && (
                    <div className="creative-section">
                        <h3 className="creative-title">Education</h3>
                        {data.education.map(edu => (
                            <div key={edu.id} className="creative-item">
                                <h4>{edu.degree}</h4>
                                <div className="creative-company">{edu.school} <span className="creative-date">// {edu.dates}</span></div>
                            </div>
                        ))}
                    </div>
                )}

                {data.projects && data.projects.length > 0 && (
                    <div className="creative-section">
                        <h3 className="creative-title">Projects</h3>
                        {data.projects.map(proj => (
                            <div key={proj.id} className="creative-item">
                                <h4>{proj.title}</h4>
                                {proj.link && <div className="creative-company">{proj.link}</div>}
                                <p>{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CreativeTemplate;
