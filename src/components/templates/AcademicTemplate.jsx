import React from 'react';

function AcademicTemplate({ data }) {
    return (
        <div className="academic-template">
            <div className="academic-header">
                <h1 className="academic-name">{data.fullName || 'Your Name'}</h1>
                <p className="academic-contact">{data.email || 'email@example.com'}</p>
            </div>

            <div className="academic-content">
                <div className="academic-section">
                    <h3 className="academic-title">Research Interests</h3>
                    <p>{data.summary || 'Academic summary...'}</p>
                </div>

                {data.education && data.education.length > 0 && (
                    <div className="academic-section">
                        <h3 className="academic-title">Education</h3>
                        {data.education.map(edu => (
                            <div key={edu.id} className="academic-item">
                                <strong>{edu.degree}</strong>, {edu.school}, {edu.dates}
                            </div>
                        ))}
                    </div>
                )}

                {data.experience && data.experience.length > 0 && (
                    <div className="academic-section">
                        <h3 className="academic-title">Professional Experience</h3>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="academic-item">
                                <strong>{exp.title}</strong>, {exp.company} ({exp.dates})
                                <p className="academic-desc">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.projects && data.projects.length > 0 && (
                    <div className="academic-section">
                        <h3 className="academic-title">Research Projects</h3>
                        {data.projects.map(proj => (
                            <div key={proj.id} className="academic-item">
                                <strong>{proj.title}</strong>
                                {proj.link && <span> - {proj.link}</span>}
                                <p className="academic-desc">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.languages && data.languages.length > 0 && (
                    <div className="academic-section">
                        <h3 className="academic-title">Languages</h3>
                        <p>{data.languages.map(l => `${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}</p>
                    </div>
                )}

                {data.skills && (
                    <div className="academic-section">
                        <h3 className="academic-title">Skills & Languages</h3>
                        <p>{data.skills}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AcademicTemplate;
