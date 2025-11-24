import React from 'react';

function ModernTemplate({ data }) {
    return (
        <div className="modern-template">
            <div className="modern-header">
                <h1 className="modern-name">{data.fullName || 'Your Name'}</h1>
                <div className="modern-contact">
                    <span>{data.email || 'email@example.com'}</span>
                </div>
            </div>

            <div className="modern-content">
                <div className="modern-section">
                    <h3 className="modern-section-title">Professional Summary</h3>
                    <p className="modern-text">{data.summary || 'Write a short summary about yourself...'}</p>
                </div>

                {data.skills && (
                    <div className="modern-section">
                        <h3 className="modern-section-title">Skills</h3>
                        <div className="skills-list">
                            {data.skills.split(',').map((skill, index) => (
                                skill.trim() && <span key={index} className="skill-badge">{skill.trim()}</span>
                            ))}
                        </div>
                    </div>
                )}

                {data.experience && data.experience.length > 0 && (
                    <div className="modern-section">
                        <h3 className="modern-section-title">Experience</h3>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="modern-item">
                                <div className="modern-item-header">
                                    <h4 className="modern-item-title">{exp.title}</h4>
                                    <span className="modern-item-date">{exp.dates}</span>
                                </div>
                                <div className="modern-item-subtitle">{exp.company}</div>
                                <p className="modern-text">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.education && data.education.length > 0 && (
                    <div className="modern-section">
                        <h3 className="modern-section-title">Education</h3>
                        {data.education.map((edu, index) => (
                            <div key={index} className="modern-item">
                                <div className="modern-item-header">
                                    <h4 className="modern-item-title">{edu.degree}</h4>
                                    <span className="modern-item-date">{edu.dates}</span>
                                </div>
                                <div className="modern-item-subtitle">{edu.school}</div>
                            </div>
                        ))}
                    </div>
                )}

                {data.projects && data.projects.length > 0 && (
                    <div className="modern-section">
                        <h3 className="modern-section-title">Projects</h3>
                        {data.projects.map((proj, index) => (
                            <div key={index} className="modern-item">
                                <div className="modern-item-header">
                                    <h4 className="modern-item-title">{proj.title}</h4>
                                    {proj.link && <span className="modern-item-date">{proj.link}</span>}
                                </div>
                                <p className="modern-text">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.languages && data.languages.length > 0 && (
                    <div className="modern-section">
                        <h3 className="modern-section-title">Languages</h3>
                        <div className="skills-list">
                            {data.languages.map((lang, index) => (
                                <div key={index} className="skill-badge" style={{ padding: '0.3rem 0.6rem', border: '1px solid #ccc', borderRadius: '4px' }}>
                                    <strong>{lang.language}</strong>: {lang.proficiency}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ModernTemplate;
