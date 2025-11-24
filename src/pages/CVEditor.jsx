import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { templates } from '../data/templates';
import ModernTemplate from '../components/templates/ModernTemplate';
import MinimalistTemplate from '../components/templates/MinimalistTemplate';
import ExecutiveTemplate from '../components/templates/ExecutiveTemplate';
import CreativeTemplate from '../components/templates/CreativeTemplate';
import TechTemplate from '../components/templates/TechTemplate';
import AcademicTemplate from '../components/templates/AcademicTemplate';
import StartupTemplate from '../components/templates/StartupTemplate';
import CorporateTemplate from '../components/templates/CorporateTemplate';
import DesignerTemplate from '../components/templates/DesignerTemplate';
import SimpleTemplate from '../components/templates/SimpleTemplate';
import html2pdf from 'html2pdf.js';

function CVEditor() {
    const { templateId } = useParams();
    const template = templates.find(t => t.id === parseInt(templateId));

    const [cvData, setCvData] = useState({
        fullName: 'John Doe',
        email: 'john@example.com',
        summary: 'Experienced professional with a proven track record of success...',
        skills: 'React, JavaScript, Node.js, CSS',
        experience: [],
        education: [],
        projects: [],
        languages: []
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCvData(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayChange = (e, index, field, section) => {
        const { value } = e.target;
        setCvData(prev => {
            const newSection = [...prev[section]];
            newSection[index] = { ...newSection[index], [field]: value };
            return { ...prev, [section]: newSection };
        });
    };

    const addItem = (section) => {
        const newItem = { id: Date.now() };
        if (section === 'languages') {
            newItem.language = '';
            newItem.proficiency = '';
        } else if (section === 'experience') {
            newItem.title = '';
            newItem.company = '';
            newItem.dates = '';
            newItem.description = '';
        } else if (section === 'education') {
            newItem.degree = '';
            newItem.school = '';
            newItem.dates = '';
        } else if (section === 'projects') {
            newItem.title = '';
            newItem.link = '';
            newItem.description = '';
        }

        setCvData(prev => ({
            ...prev,
            [section]: [...prev[section], newItem]
        }));
    };

    const removeItem = (index, section) => {
        setCvData(prev => {
            const newSection = [...prev[section]];
            newSection.splice(index, 1);
            return { ...prev, [section]: newSection };
        });
    };

    const handleDownload = () => {
        const element = document.querySelector('.cv-preview-paper');
        const opt = {
            margin: 0,
            filename: `${cvData.fullName.replace(/\s+/g, '_')}_CV.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    if (!template) return <div>Template not found</div>;

    const renderTemplate = () => {
        switch (template.id) {
            case 1: return <ModernTemplate data={cvData} />;
            case 2: return <MinimalistTemplate data={cvData} />;
            case 3: return <ExecutiveTemplate data={cvData} />;
            case 4: return <CreativeTemplate data={cvData} />;
            case 5: return <TechTemplate data={cvData} />;
            case 6: return <AcademicTemplate data={cvData} />;
            case 7: return <StartupTemplate data={cvData} />;
            case 8: return <CorporateTemplate data={cvData} />;
            case 9: return <DesignerTemplate data={cvData} />;
            case 10: return <SimpleTemplate data={cvData} />;
            default: return <div>Template design not implemented yet.</div>;
        }
    };

    return (
        <div className="editor-container">
            <div className="editor-sidebar">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>Edit CV</h2>
                    <button onClick={handleDownload} className="btn-download">Download PDF</button>
                </div>

                <div className="editor-section">
                    <h3>Personal Details</h3>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={cvData.fullName}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={cvData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Professional Summary</label>
                        <textarea
                            name="summary"
                            value={cvData.summary}
                            onChange={handleChange}
                            rows="4"
                        />
                    </div>
                    <div className="form-group">
                        <label>Skills (comma separated)</label>
                        <input
                            type="text"
                            name="skills"
                            value={cvData.skills || ''}
                            onChange={handleChange}
                            placeholder="e.g. React, Node.js, Design"
                        />
                    </div>
                </div>

                <div className="editor-section">
                    <h3>Experience</h3>
                    {cvData.experience.map((exp, index) => (
                        <div key={exp.id} className="item-group">
                            <div className="form-group">
                                <label>Job Title</label>
                                <input
                                    type="text"
                                    value={exp.title || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'title', 'experience')}
                                />
                            </div>
                            <div className="form-group">
                                <label>Company</label>
                                <input
                                    type="text"
                                    value={exp.company || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'company', 'experience')}
                                />
                            </div>
                            <div className="form-group">
                                <label>Dates</label>
                                <input
                                    type="text"
                                    value={exp.dates || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'dates', 'experience')}
                                    placeholder="e.g. 2020 - Present"
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={exp.description || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'description', 'experience')}
                                    rows="3"
                                />
                            </div>
                            <button onClick={() => removeItem(index, 'experience')} className="btn-remove">Remove</button>
                        </div>
                    ))}
                    <button onClick={() => addItem('experience')} className="btn-add">Add Experience</button>
                </div>

                <div className="editor-section">
                    <h3>Education</h3>
                    {cvData.education.map((edu, index) => (
                        <div key={edu.id} className="item-group">
                            <div className="form-group">
                                <label>Degree</label>
                                <input
                                    type="text"
                                    value={edu.degree || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'degree', 'education')}
                                />
                            </div>
                            <div className="form-group">
                                <label>School</label>
                                <input
                                    type="text"
                                    value={edu.school || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'school', 'education')}
                                />
                            </div>
                            <div className="form-group">
                                <label>Dates</label>
                                <input
                                    type="text"
                                    value={edu.dates || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'dates', 'education')}
                                    placeholder="e.g. 2016 - 2020"
                                />
                            </div>
                            <button onClick={() => removeItem(index, 'education')} className="btn-remove">Remove</button>
                        </div>
                    ))}
                    <button onClick={() => addItem('education')} className="btn-add">Add Education</button>
                </div>

                <div className="editor-section">
                    <h3>Projects</h3>
                    {cvData.projects.map((proj, index) => (
                        <div key={proj.id} className="item-group">
                            <div className="form-group">
                                <label>Project Title</label>
                                <input
                                    type="text"
                                    value={proj.title || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'title', 'projects')}
                                />
                            </div>
                            <div className="form-group">
                                <label>Link</label>
                                <input
                                    type="text"
                                    value={proj.link || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'link', 'projects')}
                                    placeholder="e.g. github.com/myproject"
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={proj.description || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'description', 'projects')}
                                    rows="2"
                                />
                            </div>
                            <button onClick={() => removeItem(index, 'projects')} className="btn-remove">Remove</button>
                        </div>
                    ))}
                    <button onClick={() => addItem('projects')} className="btn-add">Add Project</button>
                </div>

                <div className="editor-section">
                    <h3>Languages</h3>
                    {cvData.languages.map((lang, index) => (
                        <div key={lang.id} className="item-group">
                            <div className="form-group">
                                <label>Language</label>
                                <input
                                    type="text"
                                    value={lang.language || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'language', 'languages')}
                                    placeholder="e.g. English"
                                />
                            </div>
                            <div className="form-group">
                                <label>Proficiency</label>
                                <input
                                    type="text"
                                    value={lang.proficiency || ''}
                                    onChange={(e) => handleArrayChange(e, index, 'proficiency', 'languages')}
                                    placeholder="e.g. Native, Fluent"
                                />
                            </div>
                            <button onClick={() => removeItem(index, 'languages')} className="btn-remove">Remove</button>
                        </div>
                    ))}
                    <button onClick={() => addItem('languages')} className="btn-add">Add Language</button>
                </div>

            </div>

            <div className="editor-preview">
                <div className="cv-preview-paper">
                    {renderTemplate()}
                </div>
            </div>
        </div>
    );
}

export default CVEditor;
