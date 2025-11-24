import React from 'react';

function TechTemplate({ data }) {
    return (
        <div className="tech-template">
            <div className="tech-header">
                <h1 className="tech-name">&lt;{data.fullName || 'Your Name'} /&gt;</h1>
                <p className="tech-contact">const email = "{data.email || 'email@example.com'}";</p>
            </div>

            <div className="tech-body">
                <div className="tech-section">
                    <h3 className="tech-title">// Summary</h3>
                    <p className="tech-code">/* {data.summary || 'Tech summary...'} */</p>
                </div>

                {data.skills && (
                    <div className="tech-section">
                        <h3 className="tech-title">// Skills</h3>
                        <div className="tech-skills-box">
                            [{data.skills.split(',').map(s => `"${s.trim()}"`).join(', ')}]
                        </div>
                    </div>
                )}

                {data.experience && data.experience.length > 0 && (
                    <div className="tech-section">
                        <h3 className="tech-title">// Experience</h3>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="tech-item">
                                <div className="tech-func">function {exp.company.replace(/\s/g, '')}() {'{'}</div>
                                <div className="tech-indent">
                                    <div>role = "{exp.title}";</div>
                                    <div>period = "{exp.dates}";</div>
                                    <div>return "{exp.description}";</div>
                                </div>
                                <div>{'}'}</div>
                            </div>
                        ))}
                    </div>
                )}

                {data.education && data.education.length > 0 && (
                    <div className="tech-section">
                        <h3 className="tech-title">// Education</h3>
                        {data.education.map(edu => (
                            <div key={edu.id} className="tech-item">
                                <div className="tech-func">class {edu.school.replace(/\s/g, '')} {'{'}</div>
                                <div className="tech-indent">
                                    <div>degree = "{edu.degree}";</div>
                                    <div>year = "{edu.dates}";</div>
                                </div>
                                <div>{'}'}</div>
                            </div>
                        ))}
                    </div>
                )}

                {data.projects && data.projects.length > 0 && (
                    <div className="tech-section">
                        <h3 className="tech-title">// Projects</h3>
                        {data.projects.map(proj => (
                            <div key={proj.id} className="tech-item">
                                <div className="tech-func">const {proj.title.replace(/\s/g, '')} = {'{'}</div>
                                <div className="tech-indent">
                                    <div>link: "{proj.link}",</div>
                                    <div>desc: "{proj.description}"</div>
                                </div>
                                <div>{'}'}</div>
                            </div>
                        ))}
                    </div>
                )}

                {data.languages && data.languages.length > 0 && (
                    <div className="tech-section">
                        <h3 className="tech-title">// Languages</h3>
                        <div className="tech-skills-box">
                            [{data.languages.map(l => `"${l.language || ''} ${l.proficiency ? `(${l.proficiency})` : ''}"`).join(', ')}]
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TechTemplate;
