// Default Data Structure
function getDefaultResumeData() {
    return {
        personal: {
            name: 'John Doe',
            title: 'Software Engineer',
            email: 'john.doe@example.com',
            phone: '+1 234 567 8900',
            location: 'San Francisco, CA',
            links: 'linkedin.com/in/johndoe'
        },
        summary: 'Detail-oriented Software Engineer with 3+ years of experience developing scalable web applications. Proficient in React, Node.js, and Cloud Infrastructure.',
        experience: [
            { id: 1, title: 'Frontend Developer', company: 'Tech Solutions Inc.', location: 'San Francisco, CA', startDate: 'Jan 2021', endDate: 'Present', desc: 'Developed responsive web apps using React. Increased performance by 30%. Led a team of 3 junior devs.' }
        ],
        education: [
            { id: 1, degree: 'B.S.', school: 'University of Technology', specialization: 'Computer Science', cgpa: '3.8/4.0', startYear: '2016', endYear: '2020' }
        ],
        projects: [
            { id: 1, name: 'E-commerce Platform', desc: 'Built a full-stack e-commerce site serving 10k+ monthly active users.', technologies: 'React, Node.js, Express, MongoDB', githubLink: 'github.com/johndoe/ecommerce', liveLink: 'ecommerce-demo.com' }
        ],
        skills: {
            technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL'],
            tools: ['Git', 'AWS', 'Docker'],
            soft: ['Problem Solving', 'Teamwork', 'Communication'],
            languages: ['English', 'Spanish']
        },
        certifications: [
            { id: 1, name: 'AWS Certified Solutions Architect', org: 'Amazon Web Services', date: '2023', credentialId: 'AWS-12345', url: 'https://aws.amazon.com' }
        ],
        achievements: [
            { id: 1, title: 'First Place - Hackathon 2022', desc: 'Won 1st place out of 150 teams for developing an AI-driven energy saving web application.', date: 'Oct 2022' }
        ]
    };
}

let resumeData = getDefaultResumeData();

// Active editing card tracking
let editingCards = {
    experience: null,
    education: null,
    projects: null,
    certifications: null,
    achievements: null
};

// Guarantee at least one entry exists and is active for editing in each section
function ensureFirstItemsExist() {
    let modified = false;
    const sections = ['experience', 'education', 'projects', 'certifications', 'achievements'];
    
    sections.forEach(sec => {
        if (!resumeData[sec]) {
            resumeData[sec] = [];
        }
        if (resumeData[sec].length === 0) {
            let newItem = {};
            const timestamp = Date.now() + Math.floor(Math.random() * 1000);
            if (sec === 'experience') {
                newItem = { id: timestamp, title: '', company: '', location: '', startDate: '', endDate: '', desc: '' };
            } else if (sec === 'education') {
                newItem = { id: timestamp, degree: '', school: '', specialization: '', cgpa: '', startYear: '', endYear: '' };
            } else if (sec === 'projects') {
                newItem = { id: timestamp, name: '', desc: '', technologies: '', githubLink: '', liveLink: '' };
            } else if (sec === 'certifications') {
                newItem = { id: timestamp, name: '', org: '', date: '', credentialId: '', url: '' };
            } else if (sec === 'achievements') {
                newItem = { id: timestamp, title: '', desc: '', date: '' };
            }
            resumeData[sec].push(newItem);
            editingCards[sec] = timestamp;
            modified = true;
        } else if (editingCards[sec] === null || !resumeData[sec].some(item => item.id === editingCards[sec])) {
            // Default to editing the first item in the list
            editingCards[sec] = resumeData[sec][0].id;
        }
    });
    
    if (modified) {
        localStorage.setItem('resume_data', JSON.stringify(resumeData));
    }
}

// Schema compatibility migration
function migrateSchema() {
    let modified = false;

    if (!resumeData.personal) {
        resumeData.personal = { name: '', title: '', email: '', phone: '', location: '', links: '' };
        modified = true;
    } else {
        if (resumeData.personal.name === undefined) { resumeData.personal.name = ''; modified = true; }
        if (resumeData.personal.title === undefined) { resumeData.personal.title = ''; modified = true; }
        if (resumeData.personal.email === undefined) { resumeData.personal.email = ''; modified = true; }
        if (resumeData.personal.phone === undefined) { resumeData.personal.phone = ''; modified = true; }
        if (resumeData.personal.location === undefined) { resumeData.personal.location = ''; modified = true; }
        if (resumeData.personal.links === undefined) { resumeData.personal.links = ''; modified = true; }
    }

    if (typeof resumeData.skills === 'string') {
        const oldSkills = resumeData.skills ? resumeData.skills.split(',').map(s => s.trim()).filter(Boolean) : [];
        resumeData.skills = {
            technical: oldSkills,
            tools: [],
            soft: [],
            languages: []
        };
        modified = true;
    } else if (!resumeData.skills) {
        resumeData.skills = { technical: [], tools: [], soft: [], languages: [] };
        modified = true;
    } else {
        if (!resumeData.skills.technical) { resumeData.skills.technical = []; modified = true; }
        if (!resumeData.skills.tools) { resumeData.skills.tools = []; modified = true; }
        if (!resumeData.skills.soft) { resumeData.skills.soft = []; modified = true; }
        if (!resumeData.skills.languages) { resumeData.skills.languages = []; modified = true; }
    }

    if (!resumeData.certifications) {
        resumeData.certifications = [];
        modified = true;
    }

    if (!resumeData.achievements) {
        resumeData.achievements = [];
        modified = true;
    }

    if (resumeData.experience) {
        resumeData.experience.forEach(exp => {
            if (exp.location === undefined) { exp.location = ''; modified = true; }
            if (exp.startDate === undefined || exp.endDate === undefined) {
                if (exp.date) {
                    const parts = exp.date.split('-');
                    exp.startDate = parts[0] ? parts[0].trim() : '';
                    exp.endDate = parts[1] ? parts[1].trim() : '';
                } else {
                    exp.startDate = '';
                    exp.endDate = '';
                }
                modified = true;
            }
        });
    }

    if (resumeData.education) {
        resumeData.education.forEach(edu => {
            if (edu.specialization === undefined) { edu.specialization = ''; modified = true; }
            if (edu.cgpa === undefined) { edu.cgpa = ''; modified = true; }
            if (edu.startYear === undefined || edu.endYear === undefined) {
                if (edu.date) {
                    const parts = edu.date.split('-');
                    edu.startYear = parts[0] ? parts[0].trim() : '';
                    edu.endYear = parts[1] ? parts[1].trim() : '';
                } else {
                    edu.startYear = '';
                    edu.endYear = '';
                }
                modified = true;
            }
        });
    }

    if (resumeData.projects) {
        resumeData.projects.forEach(proj => {
            if (proj.technologies === undefined) { proj.technologies = ''; modified = true; }
            if (proj.githubLink === undefined) { proj.githubLink = proj.link || ''; modified = true; }
            if (proj.liveLink === undefined) { proj.liveLink = ''; modified = true; }
        });
    }

    if (modified) {
        localStorage.setItem('resume_data', JSON.stringify(resumeData));
    }
}

// DOM Elements
const preview = document.getElementById('resume-preview');
const templateSelector = document.getElementById('template-selector');

// Init
document.addEventListener('DOMContentLoaded', () => {
    // Load from local storage
    const savedData = localStorage.getItem('resume_data');
    if (savedData) {
        resumeData = JSON.parse(savedData);
        migrateSchema();
    } else {
        resumeData = getDefaultResumeData();
    }
    
    const savedTemplate = localStorage.getItem('selected_resume_template');
    if (savedTemplate && templateSelector) {
        templateSelector.value = savedTemplate;
    }

    populateForm();
    renderResume();
});

// Update State from Form
function updateResume() {
    resumeData.personal.name = document.getElementById('r-name').value || 'John Doe';
    resumeData.personal.title = document.getElementById('r-title').value;
    resumeData.personal.email = document.getElementById('r-email').value;
    resumeData.personal.phone = document.getElementById('r-phone').value;
    resumeData.personal.location = document.getElementById('r-location').value;
    resumeData.personal.links = document.getElementById('r-links').value;
    resumeData.summary = document.getElementById('r-summary').value;

    // Save & Render
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    renderResume();
}

function updateArrayItem(type, id, field, value) {
    const item = resumeData[type].find(i => i.id === id);
    if (item) {
        item[field] = value;
        // If updating heading fields, refresh the card titles dynamically
        const card = document.querySelector(`.saved-entry-card[data-id="${id}"][data-type="${type}"]`);
        if (card) {
            const titleSpan = card.querySelector('.saved-card-title');
            if (titleSpan) {
                if (type === 'experience') {
                    titleSpan.textContent = item.title || 'New Experience';
                } else if (type === 'education') {
                    titleSpan.textContent = item.degree || 'New Education';
                } else if (type === 'projects') {
                    titleSpan.textContent = item.name || 'New Project';
                } else if (type === 'certifications') {
                    titleSpan.textContent = item.name || 'New Certification';
                } else if (type === 'achievements') {
                    titleSpan.textContent = item.title || 'New Achievement';
                }
            }
        }
    }
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    renderResume();
}

function removeArrayItem(type, id) {
    resumeData[type] = resumeData[type].filter(i => i.id !== id);
    if (editingCards[type] === id) {
        editingCards[type] = null;
    }
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateForm();
    renderResume();
}

// Add Items
function addExperience() {
    const newId = Date.now();
    resumeData.experience.push({ id: newId, title: '', company: '', location: '', startDate: '', endDate: '', desc: '' });
    editingCards.experience = newId;
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateForm();
    renderResume();
}

function addEducation() {
    const newId = Date.now();
    resumeData.education.push({ id: newId, degree: '', school: '', specialization: '', cgpa: '', startYear: '', endYear: '' });
    editingCards.education = newId;
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateForm();
    renderResume();
}

function addProject() {
    const newId = Date.now();
    resumeData.projects.push({ id: newId, name: '', desc: '', technologies: '', githubLink: '', liveLink: '' });
    editingCards.projects = newId;
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateForm();
    renderResume();
}

function addCertification() {
    const newId = Date.now();
    resumeData.certifications.push({ id: newId, name: '', org: '', date: '', credentialId: '', url: '' });
    editingCards.certifications = newId;
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateForm();
    renderResume();
}

function addAchievement() {
    const newId = Date.now();
    resumeData.achievements.push({ id: newId, title: '', desc: '', date: '' });
    editingCards.achievements = newId;
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateForm();
    renderResume();
}

// Edit & Save Entry toggles for FlowCV layout
function editEntry(type, id) {
    editingCards[type] = id;
    populateForm();
}

function saveEditingEntry(type, id) {
    editingCards[type] = null;
    populateForm();
}

// Populate Form HTML
// Populate Form HTML
function populateForm() {
    // Guarantee that at least one entry exists for editing in each repeatable section
    ensureFirstItemsExist();

    document.getElementById('r-name').value = resumeData.personal.name === 'John Doe' ? '' : resumeData.personal.name;
    document.getElementById('r-title').value = resumeData.personal.title;
    document.getElementById('r-email').value = resumeData.personal.email;
    document.getElementById('r-phone').value = resumeData.personal.phone;
    document.getElementById('r-location').value = resumeData.personal.location;
    document.getElementById('r-links').value = resumeData.personal.links;
    document.getElementById('r-summary').value = resumeData.summary;

    // Exp (FlowCV style)
    const expList = document.getElementById('experience-list');
    expList.innerHTML = '';
    resumeData.experience.forEach(exp => {
        const isEditing = editingCards.experience === exp.id;
        if (isEditing) {
            expList.innerHTML += `
                <div class="editing-entry-card" data-id="${exp.id}" data-type="experience">
                    <div class="input-group">
                        <label>Job Title</label>
                        <input type="text" class="input-control" placeholder="Software Engineer" value="${exp.title || ''}" oninput="updateArrayItem('experience', ${exp.id}, 'title', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Company Name</label>
                        <input type="text" class="input-control" placeholder="Tech Solutions Inc." value="${exp.company || ''}" oninput="updateArrayItem('experience', ${exp.id}, 'company', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Location</label>
                        <input type="text" class="input-control" placeholder="San Francisco, CA" value="${exp.location || ''}" oninput="updateArrayItem('experience', ${exp.id}, 'location', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Start Date</label>
                        <input type="text" class="input-control" placeholder="Jan 2021" value="${exp.startDate || ''}" oninput="updateArrayItem('experience', ${exp.id}, 'startDate', this.value)">
                    </div>
                    <div class="input-group">
                        <label>End Date / Present</label>
                        <input type="text" class="input-control" placeholder="Present" value="${exp.endDate || ''}" oninput="updateArrayItem('experience', ${exp.id}, 'endDate', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Responsibilities & Achievements</label>
                        <textarea class="input-control" placeholder="Detailed responsibilities..." oninput="updateArrayItem('experience', ${exp.id}, 'desc', this.value)">${exp.desc || ''}</textarea>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.4rem; border-top:1px solid var(--border-glass); padding-top:0.6rem;">
                        <button class="btn btn-outline btn-sm" onclick="removeArrayItem('experience', ${exp.id}); event.stopPropagation();" style="border-color:#ff4a4a; color:#ff4a4a;"><i class="fa-solid fa-trash"></i> Delete</button>
                        <button class="btn btn-primary btn-sm" onclick="saveEditingEntry('experience', ${exp.id}); event.stopPropagation();"><i class="fa-solid fa-check"></i> Done</button>
                    </div>
                </div>
            `;
        } else {
            expList.innerHTML += `
                <div class="saved-entry-card" data-id="${exp.id}" data-type="experience" onclick="editEntry('experience', ${exp.id})">
                    <div class="card-drag-handle" onclick="event.stopPropagation();"><i class="fa-solid fa-grip-vertical"></i></div>
                    <div class="saved-card-content">
                        <div class="saved-card-title">${exp.title || 'New Experience'}</div>
                        <div class="saved-card-subtitle">${exp.company ? exp.company : ''} ${exp.startDate || exp.endDate ? `| ${exp.startDate} - ${exp.endDate}` : ''}</div>
                    </div>
                    <div class="saved-card-actions" onclick="event.stopPropagation();">
                        <button class="saved-card-btn edit-btn" onclick="editEntry('experience', ${exp.id})"><i class="fa-solid fa-pen"></i></button>
                        <button class="saved-card-btn delete-btn" onclick="removeArrayItem('experience', ${exp.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
        }
    });

    // Edu (FlowCV style)
    const eduList = document.getElementById('education-list');
    eduList.innerHTML = '';
    resumeData.education.forEach(edu => {
        const isEditing = editingCards.education === edu.id;
        if (isEditing) {
            eduList.innerHTML += `
                <div class="editing-entry-card" data-id="${edu.id}" data-type="education">
                    <div class="input-group">
                        <label>Degree</label>
                        <input type="text" class="input-control" placeholder="B.S. or M.S." value="${edu.degree || ''}" oninput="updateArrayItem('education', ${edu.id}, 'degree', this.value)">
                    </div>
                    <div class="input-group">
                        <label>School / University</label>
                        <input type="text" class="input-control" placeholder="University of Technology" value="${edu.school || ''}" oninput="updateArrayItem('education', ${edu.id}, 'school', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Specialization</label>
                        <input type="text" class="input-control" placeholder="Computer Science" value="${edu.specialization || ''}" oninput="updateArrayItem('education', ${edu.id}, 'specialization', this.value)">
                    </div>
                    <div class="input-group">
                        <label>CGPA / Percentage</label>
                        <input type="text" class="input-control" placeholder="3.8/4.0 or 85%" value="${edu.cgpa || ''}" oninput="updateArrayItem('education', ${edu.id}, 'cgpa', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Start Year</label>
                        <input type="text" class="input-control" placeholder="2016" value="${edu.startYear || ''}" oninput="updateArrayItem('education', ${edu.id}, 'startYear', this.value)">
                    </div>
                    <div class="input-group">
                        <label>End Year / Expected</label>
                        <input type="text" class="input-control" placeholder="2020" value="${edu.endYear || ''}" oninput="updateArrayItem('education', ${edu.id}, 'endYear', this.value)">
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.4rem; border-top:1px solid var(--border-glass); padding-top:0.6rem;">
                        <button class="btn btn-outline btn-sm" onclick="removeArrayItem('education', ${edu.id}); event.stopPropagation();" style="border-color:#ff4a4a; color:#ff4a4a;"><i class="fa-solid fa-trash"></i> Delete</button>
                        <button class="btn btn-primary btn-sm" onclick="saveEditingEntry('education', ${edu.id}); event.stopPropagation();"><i class="fa-solid fa-check"></i> Done</button>
                    </div>
                </div>
            `;
        } else {
            eduList.innerHTML += `
                <div class="saved-entry-card" data-id="${edu.id}" data-type="education" onclick="editEntry('education', ${edu.id})">
                    <div class="card-drag-handle" onclick="event.stopPropagation();"><i class="fa-solid fa-grip-vertical"></i></div>
                    <div class="saved-card-content">
                        <div class="saved-card-title">${edu.degree || 'New Education'}</div>
                        <div class="saved-card-subtitle">${edu.school ? edu.school : ''} ${edu.startYear || edu.endYear ? `| ${edu.startYear} - ${edu.endYear}` : ''}</div>
                    </div>
                    <div class="saved-card-actions" onclick="event.stopPropagation();">
                        <button class="saved-card-btn edit-btn" onclick="editEntry('education', ${edu.id})"><i class="fa-solid fa-pen"></i></button>
                        <button class="saved-card-btn delete-btn" onclick="removeArrayItem('education', ${edu.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
        }
    });

    // Proj (FlowCV style)
    const projList = document.getElementById('project-list');
    projList.innerHTML = '';
    resumeData.projects.forEach(proj => {
        const isEditing = editingCards.projects === proj.id;
        if (isEditing) {
            projList.innerHTML += `
                <div class="editing-entry-card" data-id="${proj.id}" data-type="projects">
                    <div class="input-group">
                        <label>Project Name</label>
                        <input type="text" class="input-control" placeholder="E-commerce Platform" value="${proj.name || ''}" oninput="updateArrayItem('projects', ${proj.id}, 'name', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Description</label>
                        <textarea class="input-control" placeholder="Brief project details..." oninput="updateArrayItem('projects', ${proj.id}, 'desc', this.value)">${proj.desc || ''}</textarea>
                    </div>
                    <div class="input-group">
                        <label>Technologies Used</label>
                        <input type="text" class="input-control" placeholder="React, Node.js, MongoDB" value="${proj.technologies || ''}" oninput="updateArrayItem('projects', ${proj.id}, 'technologies', this.value)">
                    </div>
                    <div class="input-group">
                        <label>GitHub Link</label>
                        <input type="text" class="input-control" placeholder="github.com/username/repo" value="${proj.githubLink || ''}" oninput="updateArrayItem('projects', ${proj.id}, 'githubLink', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Live Demo Link</label>
                        <input type="text" class="input-control" placeholder="example.com" value="${proj.liveLink || ''}" oninput="updateArrayItem('projects', ${proj.id}, 'liveLink', this.value)">
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.4rem; border-top:1px solid var(--border-glass); padding-top:0.6rem;">
                        <button class="btn btn-outline btn-sm" onclick="removeArrayItem('projects', ${proj.id}); event.stopPropagation();" style="border-color:#ff4a4a; color:#ff4a4a;"><i class="fa-solid fa-trash"></i> Delete</button>
                        <button class="btn btn-primary btn-sm" onclick="saveEditingEntry('projects', ${proj.id}); event.stopPropagation();"><i class="fa-solid fa-check"></i> Done</button>
                    </div>
                </div>
            `;
        } else {
            projList.innerHTML += `
                <div class="saved-entry-card" data-id="${proj.id}" data-type="projects" onclick="editEntry('projects', ${proj.id})">
                    <div class="card-drag-handle" onclick="event.stopPropagation();"><i class="fa-solid fa-grip-vertical"></i></div>
                    <div class="saved-card-content">
                        <div class="saved-card-title">${proj.name || 'New Project'}</div>
                        <div class="saved-card-subtitle">${proj.technologies ? proj.technologies : 'No technologies specified'}</div>
                    </div>
                    <div class="saved-card-actions" onclick="event.stopPropagation();">
                        <button class="saved-card-btn edit-btn" onclick="editEntry('projects', ${proj.id})"><i class="fa-solid fa-pen"></i></button>
                        <button class="saved-card-btn delete-btn" onclick="removeArrayItem('projects', ${proj.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
        }
    });

    // Certifications (FlowCV style)
    const certList = document.getElementById('certifications-list');
    certList.innerHTML = '';
    resumeData.certifications.forEach(cert => {
        const isEditing = editingCards.certifications === cert.id;
        if (isEditing) {
            certList.innerHTML += `
                <div class="editing-entry-card" data-id="${cert.id}" data-type="certifications">
                    <div class="input-group">
                        <label>Certification Name</label>
                        <input type="text" class="input-control" placeholder="AWS Certified Solutions Architect" value="${cert.name || ''}" oninput="updateArrayItem('certifications', ${cert.id}, 'name', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Issuing Organization</label>
                        <input type="text" class="input-control" placeholder="Amazon Web Services" value="${cert.org || ''}" oninput="updateArrayItem('certifications', ${cert.id}, 'org', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Issue Date</label>
                        <input type="text" class="input-control" placeholder="2023" value="${cert.date || ''}" oninput="updateArrayItem('certifications', ${cert.id}, 'date', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Credential ID (Optional)</label>
                        <input type="text" class="input-control" placeholder="AWS-12345" value="${cert.credentialId || ''}" oninput="updateArrayItem('certifications', ${cert.id}, 'credentialId', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Credential URL (Optional)</label>
                        <input type="text" class="input-control" placeholder="https://..." value="${cert.url || ''}" oninput="updateArrayItem('certifications', ${cert.id}, 'url', this.value)">
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.4rem; border-top:1px solid var(--border-glass); padding-top:0.6rem;">
                        <button class="btn btn-outline btn-sm" onclick="removeArrayItem('certifications', ${cert.id}); event.stopPropagation();" style="border-color:#ff4a4a; color:#ff4a4a;"><i class="fa-solid fa-trash"></i> Delete</button>
                        <button class="btn btn-primary btn-sm" onclick="saveEditingEntry('certifications', ${cert.id}); event.stopPropagation();"><i class="fa-solid fa-check"></i> Done</button>
                    </div>
                </div>
            `;
        } else {
            certList.innerHTML += `
                <div class="saved-entry-card" data-id="${cert.id}" data-type="certifications" onclick="editEntry('certifications', ${cert.id})">
                    <div class="card-drag-handle" onclick="event.stopPropagation();"><i class="fa-solid fa-grip-vertical"></i></div>
                    <div class="saved-card-content">
                        <div class="saved-card-title">${cert.name || 'New Certification'}</div>
                        <div class="saved-card-subtitle">${cert.org ? cert.org : ''} ${cert.date ? `| ${cert.date}` : ''}</div>
                    </div>
                    <div class="saved-card-actions" onclick="event.stopPropagation();">
                        <button class="saved-card-btn edit-btn" onclick="editEntry('certifications', ${cert.id})"><i class="fa-solid fa-pen"></i></button>
                        <button class="saved-card-btn delete-btn" onclick="removeArrayItem('certifications', ${cert.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
        }
    });

    // Achievements (FlowCV style)
    const achList = document.getElementById('achievements-list');
    achList.innerHTML = '';
    resumeData.achievements.forEach(ach => {
        const isEditing = editingCards.achievements === ach.id;
        if (isEditing) {
            achList.innerHTML += `
                <div class="editing-entry-card" data-id="${ach.id}" data-type="achievements">
                    <div class="input-group">
                        <label>Achievement Title</label>
                        <input type="text" class="input-control" placeholder="First Place - Hackathon 2022" value="${ach.title || ''}" oninput="updateArrayItem('achievements', ${ach.id}, 'title', this.value)">
                    </div>
                    <div class="input-group">
                        <label>Description</label>
                        <textarea class="input-control" placeholder="Brief achievement details..." oninput="updateArrayItem('achievements', ${ach.id}, 'desc', this.value)">${ach.desc || ''}</textarea>
                    </div>
                    <div class="input-group">
                        <label>Date (Optional)</label>
                        <input type="text" class="input-control" placeholder="Oct 2022" value="${ach.date || ''}" oninput="updateArrayItem('achievements', ${ach.id}, 'date', this.value)">
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.4rem; border-top:1px solid var(--border-glass); padding-top:0.6rem;">
                        <button class="btn btn-outline btn-sm" onclick="removeArrayItem('achievements', ${ach.id}); event.stopPropagation();" style="border-color:#ff4a4a; color:#ff4a4a;"><i class="fa-solid fa-trash"></i> Delete</button>
                        <button class="btn btn-primary btn-sm" onclick="saveEditingEntry('achievements', ${ach.id}); event.stopPropagation();"><i class="fa-solid fa-check"></i> Done</button>
                    </div>
                </div>
            `;
        } else {
            achList.innerHTML += `
                <div class="saved-entry-card" data-id="${ach.id}" data-type="achievements" onclick="editEntry('achievements', ${ach.id})">
                    <div class="card-drag-handle" onclick="event.stopPropagation();"><i class="fa-solid fa-grip-vertical"></i></div>
                    <div class="saved-card-content">
                        <div class="saved-card-title">${ach.title || 'New Achievement'}</div>
                        <div class="saved-card-subtitle">${ach.date ? ach.date : ''}</div>
                    </div>
                    <div class="saved-card-actions" onclick="event.stopPropagation();">
                        <button class="saved-card-btn edit-btn" onclick="editEntry('achievements', ${ach.id})"><i class="fa-solid fa-pen"></i></button>
                        <button class="saved-card-btn delete-btn" onclick="removeArrayItem('achievements', ${ach.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
        }
    });

    // Skills categories populator
    populateSkillsForm();

    // Init drag events for saved cards
    initDragAndDrop();
}

// Render Skills tags categories
function populateSkillsForm() {
    const skillsList = document.getElementById('skills-list');
    skillsList.innerHTML = '';

    const categories = [
        { key: 'technical', label: 'Technical Skills', placeholder: 'Add Technical Skill... (e.g. React)' },
        { key: 'tools', label: 'Tools & Technologies', placeholder: 'Add Tool... (e.g. Git)' },
        { key: 'soft', label: 'Soft Skills', placeholder: 'Add Soft Skill... (e.g. Teamwork)' },
        { key: 'languages', label: 'Languages', placeholder: 'Add Language... (e.g. English)' }
    ];

    categories.forEach(cat => {
        const list = resumeData.skills[cat.key] || [];
        const chipsHtml = list.map((skill, index) => `
            <span class="skill-chip">
                ${skill}
                <button class="remove-chip-btn" onclick="removeSkillChip('${cat.key}', ${index})"><i class="fa-solid fa-times"></i></button>
            </span>
        `).join('');

        skillsList.innerHTML += `
            <div class="skills-category-box">
                <div class="skills-category-title">${cat.label}</div>
                <div class="chips-container" id="chips-${cat.key}">
                    ${chipsHtml || '<span style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">No skills added yet</span>'}
                </div>
                <div class="chip-input-wrapper">
                    <input type="text" id="input-${cat.key}" placeholder="${cat.placeholder}" class="input-control chip-input" onkeydown="handleSkillInput(event, '${cat.key}')">
                    <button class="add-chip-btn" onclick="addSkillFromInput('${cat.key}')">+</button>
                </div>
            </div>
        `;
    });
}

function handleSkillInput(event, category) {
    if (event.key === 'Enter') {
        event.preventDefault();
        addSkillFromInput(category);
    }
}

function addSkillFromInput(category) {
    const input = document.getElementById(`input-${category}`);
    const value = input.value.trim();
    if (value) {
        if (!resumeData.skills[category].includes(value)) {
            resumeData.skills[category].push(value);
            localStorage.setItem('resume_data', JSON.stringify(resumeData));
            populateSkillsForm();
            renderResume();
        }
        input.value = '';
    }
}

function removeSkillChip(category, index) {
    resumeData.skills[category].splice(index, 1);
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
    populateSkillsForm();
    renderResume();
}

// Native Drag and Drop Reordering
let dragSrcEl = null;

function handleDragStart(e) {
    this.style.opacity = '0.4';
    dragSrcEl = this;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
    e.dataTransfer.setData('source-id', this.getAttribute('data-id'));
    e.dataTransfer.setData('source-type', this.getAttribute('data-type'));
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDragEnter(e) {
    this.classList.add('drag-over');
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    e.stopPropagation();
    e.preventDefault();
    
    const sourceType = e.dataTransfer.getData('source-type');
    const targetType = this.getAttribute('data-type');
    
    if (dragSrcEl !== this && sourceType === targetType) {
        const sourceId = parseInt(e.dataTransfer.getData('source-id'));
        const targetId = parseInt(this.getAttribute('data-id'));
        
        const list = resumeData[sourceType];
        const sourceIndex = list.findIndex(item => item.id === sourceId);
        const targetIndex = list.findIndex(item => item.id === targetId);
        
        if (sourceIndex !== -1 && targetIndex !== -1) {
            const [movedItem] = list.splice(sourceIndex, 1);
            list.splice(targetIndex, 0, movedItem);
            
            localStorage.setItem('resume_data', JSON.stringify(resumeData));
            populateForm();
            renderResume();
        }
    }
    return false;
}

function handleDragEnd(e) {
    this.style.opacity = '1.0';
    document.querySelectorAll('.saved-entry-card').forEach(card => {
        card.classList.remove('drag-over');
    });
}

function initDragAndDrop() {
    const cards = document.querySelectorAll('.saved-entry-card');
    cards.forEach(card => {
        card.setAttribute('draggable', 'true');
        card.addEventListener('dragstart', handleDragStart, false);
        card.addEventListener('dragenter', handleDragEnter, false);
        card.addEventListener('dragover', handleDragOver, false);
        card.addEventListener('dragleave', handleDragLeave, false);
        card.addEventListener('drop', handleDrop, false);
        card.addEventListener('dragend', handleDragEnd, false);
    });
}

// Template Switcher
templateSelector.addEventListener('change', (e) => {
    localStorage.setItem('selected_resume_template', e.target.value);
    renderResume();
});

// Reset
document.getElementById('btn-reset').addEventListener('click', () => {
    if(confirm("Clear all data?")) {
        localStorage.removeItem('resume_data');
        location.reload();
    }
});

// HTML2PDF Download
document.getElementById('btn-download').addEventListener('click', () => {
    const element = document.getElementById('resume-preview');
    const opt = {
        margin:       0,
        filename:     `${resumeData.personal.name.replace(/\s+/g, '_')}_Resume.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
});


// ==========================================
// RENDER ENGINE (10 TEMPLATES)
// ==========================================

function formatBullets(text) {
    if (!text) return '';
    const points = text.split('. ').filter(p => p.trim().length > 0);
    if(points.length === 1 && text.length < 50) return `<p>${text}</p>`;
    return `<ul style="margin:0; padding-left:20px; font-size:inherit;">${points.map(p => `<li style="margin-bottom:3px;">${p.trim()}${p.endsWith('.')?'':'.'}</li>`).join('')}</ul>`;
}

function hasSkills(skills) {
    if (!skills) return false;
    return (skills.technical && skills.technical.length) || 
           (skills.tools && skills.tools.length) || 
           (skills.soft && skills.soft.length) || 
           (skills.languages && skills.languages.length);
}

function renderSkillsCategory(label, array) {
    if (!array || !array.length) return '';
    return `<div style="font-size: 13px; margin-bottom: 5px;"><strong style="color: #0f172a;">${label}:</strong> ${array.join(', ')}</div>`;
}

function renderSkillsCategoryMinimal(label, array) {
    if (!array || !array.length) return '';
    return `
        <div style="margin-top: 10px;">
            <h4 style="font-size:11px; text-transform:uppercase; color:#64748b; margin-bottom:4px;">${label}</h4>
            <div style="font-size:11px; color:#334155; line-height:1.4; display:flex; flex-wrap:wrap; gap:3px;">
                ${array.map(s => `<span style="display:inline-block; background:#e2e8f0; padding:2px 5px; border-radius:4px; margin-bottom:3px;">${s}</span>`).join('')}
            </div>
        </div>
    `;
}

function renderSkillsCategoryCorporate(label, array) {
    if (!array || !array.length) return '';
    return `<div style="font-size: 12px; margin-bottom: 4px;"><strong style="text-transform:uppercase; font-size:11px;">${label}:</strong> ${array.join(', ')}</div>`;
}

function renderSkillsCategoryFallback(label, array) {
    if (!array || !array.length) return '';
    return `<div style="font-size: 13px; margin-bottom: 6px;"><strong style="color:#111827;">${label}:</strong> ${array.join(', ')}</div>`;
}

function renderResume() {
    const t = templateSelector.value;
    let html = '';
    const { personal: p, summary, experience, education, projects, skills, certifications, achievements } = resumeData;

    const contactStr = [p.email, p.phone, p.location, p.links].filter(x=>x).join(' | ');

    if (t === 'template-swe' || t === 'template-modern') {
        // Modern 1-Column ATS
        html = `
        <div style="padding: 40px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; line-height:1.5;">
            <div style="text-align:center; border-bottom: 2px solid #2563eb; padding-bottom: 15px; margin-bottom: 15px;">
                <h1 style="margin:0; font-size: 28px; color: #1e293b;">${p.name}</h1>
                <h3 style="margin:5px 0; font-size: 16px; font-weight:normal; color: #3b82f6;">${p.title}</h3>
                <p style="margin:0; font-size: 12px; color: #64748b;">${contactStr}</p>
            </div>
            
            ${summary ? `
            <div style="margin-bottom: 20px;">
                <p style="font-size: 13px; margin:0;">${summary}</p>
            </div>` : ''}
            
            ${hasSkills(skills) ? `
            <div style="margin-bottom: 20px;">
                <h2 style="font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; margin-bottom: 10px; padding-bottom: 3px; color: #0f172a;">Skills</h2>
                ${renderSkillsCategory('Technical Skills', skills.technical)}
                ${renderSkillsCategory('Tools & Technologies', skills.tools)}
                ${renderSkillsCategory('Soft Skills', skills.soft)}
                ${renderSkillsCategory('Languages', skills.languages)}
            </div>` : ''}

            ${experience && experience.length ? `
            <div style="margin-bottom: 20px;">
                <h2 style="font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; margin-bottom: 10px; padding-bottom: 3px; color: #0f172a;">Experience</h2>
                ${experience.map(e => `
                    <div style="margin-bottom: 15px;">
                        <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:14px;">
                            <span>${e.title} at ${e.company} ${e.location ? `| ${e.location}` : ''}</span>
                            <span>${e.startDate || ''} ${e.endDate ? `- ${e.endDate}` : ''}</span>
                        </div>
                        <div style="font-size:13px; margin-top:5px; color:#475569;">${formatBullets(e.desc)}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${projects && projects.length ? `
            <div style="margin-bottom: 20px;">
                <h2 style="font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; margin-bottom: 10px; padding-bottom: 3px; color: #0f172a;">Projects</h2>
                ${projects.map(pr => `
                    <div style="margin-bottom: 15px;">
                        <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:14px;">
                            <span>${pr.name} ${pr.technologies ? `<span style="font-weight:normal; font-size:12px; color:#64748b;"> (${pr.technologies})</span>` : ''}</span>
                            <span style="font-weight:normal; font-size:12px; color:#2563eb;">
                                ${pr.githubLink ? `<a href="${pr.githubLink.startsWith('http') ? pr.githubLink : 'https://' + pr.githubLink}" target="_blank" style="color:#2563eb; text-decoration:none; margin-right:8px;">GitHub</a>` : ''}
                                ${pr.liveLink ? `<a href="${pr.liveLink.startsWith('http') ? pr.liveLink : 'https://' + pr.liveLink}" target="_blank" style="color:#2563eb; text-decoration:none;">Demo</a>` : ''}
                            </span>
                        </div>
                        <div style="font-size:13px; margin-top:5px; color:#475569;">${formatBullets(pr.desc)}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${education && education.length ? `
            <div style="margin-bottom: 20px;">
                <h2 style="font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; margin-bottom: 10px; padding-bottom: 3px; color: #0f172a;">Education</h2>
                ${education.map(e => `
                    <div style="margin-bottom: 12px; display:flex; justify-content:space-between; align-items:flex-start;">
                        <div>
                            <div style="font-weight:bold; font-size:14px;">${e.degree} ${e.specialization ? `in ${e.specialization}` : ''}</div>
                            <div style="font-size:13px; color:#475569;">${e.school} ${e.cgpa ? `| CGPA: ${e.cgpa}` : ''}</div>
                        </div>
                        <div style="font-size:13px; font-weight:bold;">${e.startYear || ''} ${e.endYear ? `- ${e.endYear}` : ''}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${certifications && certifications.length ? `
            <div style="margin-bottom: 20px;">
                <h2 style="font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; margin-bottom: 10px; padding-bottom: 3px; color: #0f172a;">Certifications</h2>
                ${certifications.map(c => `
                    <div style="margin-bottom: 10px;">
                        <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:13px;">
                            <span>${c.name} - ${c.org}</span>
                            <span>${c.date}</span>
                        </div>
                        ${c.credentialId || c.url ? `
                        <div style="font-size:12px; color:#64748b; margin-top:2px;">
                            ${c.credentialId ? `<span>ID: ${c.credentialId}</span>` : ''}
                            ${c.credentialId && c.url ? ' | ' : ''}
                            ${c.url ? `<a href="${c.url.startsWith('http') ? c.url : 'https://' + c.url}" target="_blank" style="color:#2563eb; text-decoration:none;">Verify Certificate</a>` : ''}
                        </div>` : ''}
                    </div>
                `).join('')}
            </div>` : ''}

            ${achievements && achievements.length ? `
            <div style="margin-bottom: 20px;">
                <h2 style="font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; margin-bottom: 10px; padding-bottom: 3px; color: #0f172a;">Achievements</h2>
                ${achievements.map(a => `
                    <div style="margin-bottom: 10px;">
                        <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:13px;">
                            <span>${a.title}</span>
                            <span>${a.date || ''}</span>
                        </div>
                        <div style="font-size:12px; color:#475569; margin-top:2px;">${a.desc}</div>
                    </div>
                `).join('')}
            </div>` : ''}
        </div>
        `;
    } 
    else if (t === 'template-frontend' || t === 'template-minimal') {
        // Minimal 2-Column
        html = `
        <div style="display:flex; height:100%; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
            <div style="width: 35%; background: #f8fafc; padding: 40px 20px; border-right: 1px solid #e2e8f0;">
                <div style="font-size:24px; font-weight:bold; color:#0f172a; line-height:1.2;">${p.name.split(' ').join('<br>')}</div>
                <div style="font-size:14px; color:#0ea5e9; font-weight:600; margin-top:10px;">${p.title}</div>
                
                <div style="margin-top: 30px;">
                    <h3 style="font-size:12px; text-transform:uppercase; color:#64748b; letter-spacing:1px; margin-bottom:10px;">Contact</h3>
                    <div style="font-size:12px; color:#334155; line-height:1.8;">
                        ${p.email ? `<div>${p.email}</div>` : ''}
                        ${p.phone ? `<div>${p.phone}</div>` : ''}
                        ${p.location ? `<div>${p.location}</div>` : ''}
                        ${p.links ? `<div>${p.links}</div>` : ''}
                    </div>
                </div>

                ${hasSkills(skills) ? `
                <div style="margin-top: 30px;">
                    <h3 style="font-size:12px; text-transform:uppercase; color:#64748b; letter-spacing:1px; margin-bottom:5px;">Skills</h3>
                    ${renderSkillsCategoryMinimal('Technical', skills.technical)}
                    ${renderSkillsCategoryMinimal('Tools', skills.tools)}
                    ${renderSkillsCategoryMinimal('Soft Skills', skills.soft)}
                    ${renderSkillsCategoryMinimal('Languages', skills.languages)}
                </div>` : ''}
                
                ${education && education.length ? `
                <div style="margin-top: 30px;">
                    <h3 style="font-size:12px; text-transform:uppercase; color:#64748b; letter-spacing:1px; margin-bottom:10px;">Education</h3>
                    ${education.map(e => `
                        <div style="margin-bottom:15px;">
                            <div style="font-size:13px; font-weight:bold; color:#0f172a;">${e.degree} ${e.specialization ? `(${e.specialization})` : ''}</div>
                            <div style="font-size:12px; color:#475569;">${e.school}</div>
                            <div style="font-size:11px; color:#64748b;">${e.startYear || ''} ${e.endYear ? `- ${e.endYear}` : ''} ${e.cgpa ? `| CGPA: ${e.cgpa}` : ''}</div>
                        </div>
                    `).join('')}
                </div>` : ''}

                ${certifications && certifications.length ? `
                <div style="margin-top: 30px;">
                    <h3 style="font-size:12px; text-transform:uppercase; color:#64748b; letter-spacing:1px; margin-bottom:10px;">Certifications</h3>
                    ${certifications.map(c => `
                        <div style="margin-bottom:12px; font-size:12px;">
                            <div style="font-weight:bold; color:#0f172a;">${c.name}</div>
                            <div style="color:#475569;">${c.org} | ${c.date}</div>
                            ${c.url ? `<a href="${c.url.startsWith('http') ? c.url : 'https://' + c.url}" target="_blank" style="color:#0ea5e9; text-decoration:none; font-size:11px;">Verify Certificate</a>` : ''}
                        </div>
                    `).join('')}
                </div>` : ''}
            </div>
            
            <div style="width: 65%; padding: 40px 30px; background: #ffffff;">
                ${summary ? `
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size:16px; color:#0f172a; border-bottom:2px solid #f1f5f9; padding-bottom:5px; margin-bottom:15px;">Profile</h3>
                    <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">${summary}</p>
                </div>` : ''}

                ${experience && experience.length ? `
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size:16px; color:#0f172a; border-bottom:2px solid #f1f5f9; padding-bottom:5px; margin-bottom:15px;">Experience</h3>
                    ${experience.map(e => `
                        <div style="margin-bottom: 20px;">
                            <div style="display:flex; justify-content:space-between; align-items:baseline;">
                                <div style="font-size:14px; font-weight:600; color:#0f172a;">${e.title}</div>
                                <div style="font-size:12px; color:#64748b;">${e.startDate || ''} ${e.endDate ? `- ${e.endDate}` : ''}</div>
                            </div>
                            <div style="font-size:13px; color:#0ea5e9; font-weight:500; margin-bottom:5px;">${e.company} ${e.location ? `| ${e.location}` : ''}</div>
                            <div style="font-size:13px; color:#475569; line-height:1.5;">${formatBullets(e.desc)}</div>
                        </div>
                    `).join('')}
                </div>` : ''}

                ${projects && projects.length ? `
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size:16px; color:#0f172a; border-bottom:2px solid #f1f5f9; padding-bottom:5px; margin-bottom:15px;">Projects</h3>
                    ${projects.map(pr => `
                        <div style="margin-bottom: 20px;">
                            <div style="display:flex; justify-content:space-between; align-items:baseline;">
                                <div style="font-size:14px; font-weight:600; color:#0f172a;">${pr.name} ${pr.technologies ? `<span style="font-weight:normal; font-size:12px; color:#64748b;"> (${pr.technologies})</span>` : ''}</div>
                                <div style="font-size:12px;">
                                    ${pr.githubLink ? `<a href="${pr.githubLink.startsWith('http') ? pr.githubLink : 'https://' + pr.githubLink}" target="_blank" style="color:#0ea5e9; text-decoration:none; margin-right:8px;">GitHub</a>` : ''}
                                    ${pr.liveLink ? `<a href="${pr.liveLink.startsWith('http') ? pr.liveLink : 'https://' + pr.liveLink}" target="_blank" style="color:#0ea5e9; text-decoration:none;">Demo</a>` : ''}
                                </div>
                            </div>
                            <div style="font-size:13px; color:#475569; line-height:1.5; margin-top:5px;">${formatBullets(pr.desc)}</div>
                        </div>
                    `).join('')}
                </div>` : ''}

                ${achievements && achievements.length ? `
                <div style="margin-bottom: 30px;">
                    <h3 style="font-size:16px; color:#0f172a; border-bottom:2px solid #f1f5f9; padding-bottom:5px; margin-bottom:15px;">Achievements</h3>
                    ${achievements.map(a => `
                        <div style="margin-bottom: 12px; font-size:13px;">
                            <div style="display:flex; justify-content:space-between; font-weight:600; color:#0f172a;">
                                <span>${a.title}</span>
                                <span style="font-weight:normal; font-size:12px; color:#64748b;">${a.date || ''}</span>
                            </div>
                            <div style="color:#475569; margin-top:3px;">${a.desc}</div>
                        </div>
                    `).join('')}
                </div>` : ''}
            </div>
        </div>
        `;
    }
    else if (t === 'template-corporate' || t === 'template-mechanical' || t === 'template-fullstack') {
        // Strict Corporate Formal
        html = `
        <div style="padding: 40px 50px; font-family: 'Times New Roman', Times, serif; color: #000; line-height:1.4;">
            <div style="text-align:center; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 15px;">
                <h1 style="margin:0; font-size: 24px; text-transform:uppercase;">${p.name}</h1>
                <p style="margin:5px 0 0 0; font-size: 12px;">${contactStr}</p>
            </div>
            
            ${summary ? `
            <div style="margin-bottom: 15px;">
                <p style="font-size: 12px; margin:0; text-align:justify;">${summary}</p>
            </div>` : ''}

            ${experience && experience.length ? `
            <div style="margin-bottom: 15px;">
                <h2 style="font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 8px; padding-bottom: 2px;">Professional Experience</h2>
                ${experience.map(e => `
                    <div style="margin-bottom: 10px;">
                        <div style="display:flex; justify-content:space-between;">
                            <span style="font-weight:bold; font-size:12px;">${e.company} ${e.location ? `- ${e.location}` : ''}</span>
                            <span style="font-size:12px;">${e.startDate || ''} ${e.endDate ? `- ${e.endDate}` : ''}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
                            <span style="font-style:italic; font-size:12px;">${e.title}</span>
                        </div>
                        <div style="font-size:12px; text-align:justify;">${formatBullets(e.desc)}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${education && education.length ? `
            <div style="margin-bottom: 15px;">
                <h2 style="font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 8px; padding-bottom: 2px;">Education</h2>
                ${education.map(e => `
                    <div style="margin-bottom: 8px; display:flex; justify-content:space-between;">
                        <div>
                            <div style="font-weight:bold; font-size:12px;">${e.school}</div>
                            <div style="font-style:italic; font-size:12px;">${e.degree} ${e.specialization ? `in ${e.specialization}` : ''} ${e.cgpa ? `| CGPA: ${e.cgpa}` : ''}</div>
                        </div>
                        <div style="font-size:12px;">${e.startYear || ''} ${e.endYear ? `- ${e.endYear}` : ''}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${projects && projects.length ? `
            <div style="margin-bottom: 15px;">
                <h2 style="font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 8px; padding-bottom: 2px;">Projects</h2>
                ${projects.map(pr => `
                    <div style="margin-bottom: 8px;">
                        <div style="font-weight:bold; font-size:12px; display:flex; justify-content:space-between;">
                            <span>${pr.name} ${pr.technologies ? `(${pr.technologies})` : ''}</span>
                            <span style="font-weight:normal; font-size:11px;">
                                ${pr.githubLink ? `[GitHub: ${pr.githubLink}]` : ''} ${pr.liveLink ? `[Demo: ${pr.liveLink}]` : ''}
                            </span>
                        </div>
                        <div style="font-size:12px; text-align:justify; margin-top:2px;">${formatBullets(pr.desc)}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${certifications && certifications.length ? `
            <div style="margin-bottom: 15px;">
                <h2 style="font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 8px; padding-bottom: 2px;">Certifications</h2>
                ${certifications.map(c => `
                    <div style="margin-bottom: 6px; display:flex; justify-content:space-between; font-size:12px;">
                        <span><strong style="font-weight:bold;">${c.name}</strong> - ${c.org} ${c.credentialId ? `(ID: ${c.credentialId})` : ''}</span>
                        <span>${c.date}</span>
                    </div>
                `).join('')}
            </div>` : ''}

            ${achievements && achievements.length ? `
            <div style="margin-bottom: 15px;">
                <h2 style="font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 8px; padding-bottom: 2px;">Achievements</h2>
                ${achievements.map(a => `
                    <div style="margin-bottom: 6px; display:flex; justify-content:space-between; font-size:12px;">
                        <span><strong style="font-weight:bold;">${a.title}</strong> - ${a.desc}</span>
                        <span>${a.date || ''}</span>
                    </div>
                `).join('')}
            </div>` : ''}

            ${hasSkills(skills) ? `
            <div>
                <h2 style="font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 8px; padding-bottom: 2px;">Skills</h2>
                ${renderSkillsCategoryCorporate('Technical', skills.technical)}
                ${renderSkillsCategoryCorporate('Tools', skills.tools)}
                ${renderSkillsCategoryCorporate('Soft', skills.soft)}
                ${renderSkillsCategoryCorporate('Languages', skills.languages)}
            </div>` : ''}
        </div>
        `;
    }
    else {
        // Fallback layout (fresher, data, experienced defaults to a clean hybrid)
        html = `
        <div style="padding: 40px; font-family: 'Inter', sans-serif; color: #1f2937; line-height:1.5;">
            <div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom: 3px solid #1f2937; padding-bottom: 15px; margin-bottom: 20px;">
                <div>
                    <h1 style="margin:0; font-size: 32px; font-weight:800; letter-spacing:-1px;">${p.name.toUpperCase()}</h1>
                    <h3 style="margin:5px 0 0 0; font-size: 16px; font-weight:500; color: #4b5563;">${p.title}</h3>
                </div>
                <div style="text-align:right; font-size:12px; color:#6b7280; line-height:1.6;">
                    ${p.email ? `<div>${p.email}</div>` : ''}
                    ${p.phone ? `<div>${p.phone}</div>` : ''}
                    ${p.location ? `<div>${p.location}</div>` : ''}
                    ${p.links ? `<div>${p.links}</div>` : ''}
                </div>
            </div>
            
            ${summary ? `
            <div style="margin-bottom: 25px;">
                <p style="font-size: 13px; margin:0; color:#374151;">${summary}</p>
            </div>` : ''}
            
            ${experience && experience.length ? `
            <div style="margin-bottom: 25px;">
                <h2 style="font-size: 16px; font-weight:700; color: #111827; margin-bottom: 15px;">Experience</h2>
                ${experience.map(e => `
                    <div style="margin-bottom: 15px; padding-left:15px; border-left:2px solid #e5e7eb;">
                        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:14px; color:#1f2937;">
                            <span>${e.title}</span>
                            <span style="font-weight:500; color:#6b7280; font-size:13px;">${e.startDate || ''} ${e.endDate ? `- ${e.endDate}` : ''}</span>
                        </div>
                        <div style="font-size:13px; font-weight:500; color:#4b5563; margin-bottom:8px;">${e.company} ${e.location ? `| ${e.location}` : ''}</div>
                        <div style="font-size:13px; color:#4b5563;">${formatBullets(e.desc)}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${education && education.length ? `
            <div style="margin-bottom: 25px;">
                <h2 style="font-size: 16px; font-weight:700; color: #111827; margin-bottom: 15px;">Education</h2>
                ${education.map(e => `
                    <div style="margin-bottom: 15px;">
                        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:14px; color:#1f2937;">
                            <span>${e.degree} ${e.specialization ? `in ${e.specialization}` : ''}</span>
                            <span style="font-weight:500; color:#6b7280; font-size:13px;">${e.startYear || ''} ${e.endYear ? `- ${e.endYear}` : ''}</span>
                        </div>
                        <div style="font-size:13px; font-weight:500; color:#4b5563;">${e.school} ${e.cgpa ? `| CGPA: ${e.cgpa}` : ''}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${projects && projects.length ? `
            <div style="margin-bottom: 25px;">
                <h2 style="font-size: 16px; font-weight:700; color: #111827; margin-bottom: 15px;">Projects</h2>
                ${projects.map(pr => `
                    <div style="margin-bottom: 15px;">
                        <div style="font-weight:700; font-size:14px; color:#1f2937;">
                            <span>${pr.name} ${pr.technologies ? `<span style="font-weight:normal; font-size:12px; color:#6b7280;"> (${pr.technologies})</span>` : ''}</span>
                        </div>
                        ${pr.githubLink || pr.liveLink ? `
                        <div style="font-size:12px; margin-top:2px;">
                            ${pr.githubLink ? `<a href="${pr.githubLink.startsWith('http') ? pr.githubLink : 'https://' + pr.githubLink}" target="_blank" style="color:#2563eb; text-decoration:none; margin-right:8px;">GitHub</a>` : ''}
                            ${pr.liveLink ? `<a href="${pr.liveLink.startsWith('http') ? pr.liveLink : 'https://' + pr.liveLink}" target="_blank" style="color:#2563eb; text-decoration:none;">Demo</a>` : ''}
                        </div>` : ''}
                        <div style="font-size:13px; color:#4b5563; margin-top:4px;">${formatBullets(pr.desc)}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${certifications && certifications.length ? `
            <div style="margin-bottom: 25px;">
                <h2 style="font-size: 16px; font-weight:700; color: #111827; margin-bottom: 15px;">Certifications</h2>
                ${certifications.map(c => `
                    <div style="margin-bottom: 12px; font-size:13px;">
                        <div style="display:flex; justify-content:space-between; font-weight:700; color:#1f2937;">
                            <span>${c.name}</span>
                            <span style="font-weight:500; color:#6b7280; font-size:12px;">${c.date}</span>
                        </div>
                        <div style="font-size:13px; color:#4b5563; margin-top:2px;">
                            <span>${c.org}</span>
                            ${c.credentialId ? `<span style="color:#6b7280;"> | ID: ${c.credentialId}</span>` : ''}
                            ${c.url ? ` | <a href="${c.url.startsWith('http') ? c.url : 'https://' + c.url}" target="_blank" style="color:#2563eb; text-decoration:none;">Verify</a>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${achievements && achievements.length ? `
            <div style="margin-bottom: 25px;">
                <h2 style="font-size: 16px; font-weight:700; color: #111827; margin-bottom: 15px;">Achievements</h2>
                ${achievements.map(a => `
                    <div style="margin-bottom: 12px; font-size:13px;">
                        <div style="display:flex; justify-content:space-between; font-weight:700; color:#1f2937;">
                            <span>${a.title}</span>
                            <span style="font-weight:500; color:#6b7280; font-size:12px;">${a.date || ''}</span>
                        </div>
                        <div style="font-size:13px; color:#4b5563; margin-top:2px;">${a.desc}</div>
                    </div>
                `).join('')}
            </div>` : ''}

            ${hasSkills(skills) ? `
            <div>
                <h2 style="font-size: 16px; font-weight:700; color: #111827; margin-bottom: 10px;">Skills</h2>
                <div style="font-size: 13px; color:#374151; font-weight:500;">
                    ${renderSkillsCategoryFallback('Technical Skills', skills.technical)}
                    ${renderSkillsCategoryFallback('Tools & Technologies', skills.tools)}
                    ${renderSkillsCategoryFallback('Soft Skills', skills.soft)}
                    ${renderSkillsCategoryFallback('Languages', skills.languages)}
                </div>
            </div>` : ''}
        </div>
        `;
    }

    preview.innerHTML = html;
}
