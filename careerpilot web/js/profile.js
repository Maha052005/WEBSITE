/**
 * Career Pilot - Profile & Credentials Module JavaScript Logic
 */

// Core Seed Profile Data
const DEFAULT_PROFILE_DATA = {
    personal: {
        photoUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
        name: "John Doe",
        headline: "Aspiring Full-Stack Software Engineer | CS Undergraduate",
        email: "john.doe@university.edu",
        phone: "+1 (555) 019-2834",
        dob: "2003-08-15",
        location: "San Francisco, CA",
        linkedin: "linkedin.com/in/johndoe",
        github: "github.com/johndoe",
        portfolio: "johndoe.dev"
    },
    professional: {
        currentRole: "Computer Science Undergraduate",
        experienceLevel: "Entry Level (0-2 years)",
        preferredRole: "Software Engineer",
        industry: "Technology",
        skills: ["JavaScript", "Python", "React", "Node.js", "SQL", "Git", "HTML5", "CSS3"],
        objective: "Detail-oriented Computer Science student with project experiences building full-stack web applications. Seeking a software development opportunity to apply data structures, algorithms, and modular design workflows.",
        preferredLocation: "San Francisco, CA; Remote",
        employmentPreference: "Full-Time"
    },
    education: {
        degree: "B.S. in Computer Science",
        school: "State Technical University",
        gradYear: "2026",
        cgpa: "3.85 / 4.0",
        additionalQualifications: "Dean's List Honors (Fall 2023 - Spring 2025)"
    },
    certifications: [
        { id: "cert-aws", name: "AWS Certified Developer - Associate", issuer: "Amazon Web Services", issueDate: "2025-05-10", expiryDate: "2028-05-10", credentialId: "AWS-DEV-98765", url: "https://aws.amazon.com" },
        { id: "cert-meta", name: "Meta Front-End Developer Professional Certificate", issuer: "Meta (Coursera)", issueDate: "2024-11-20", expiryDate: "", credentialId: "COURSERA-META-5544", url: "https://coursera.org" }
    ],
    achievements: [
        { id: "ach-1", type: "Hackathon", title: "1st Place Winner - StateHack 2024", date: "2024-04-12", desc: "Collaborated in a team of 4 to design and present a localized food donation locator using Node.js and REST APIs." },
        { id: "ach-2", type: "Competition", title: "Top 50 - Regional Algorithmic coding Cup", date: "2024-10-05", desc: "Completed 7 optimization programming challenges within a 4-hour constraints window." }
    ],
    resumes: [
        { id: "res-v2", name: "John_Doe_Software_Eng_v2.pdf", date: "2026-06-20", size: "245 KB", score: 85, active: true },
        { id: "res-v1", name: "John_Doe_General_Resume.pdf", date: "2026-05-10", size: "238 KB", score: 72, active: false }
    ],
    settings: {
        theme: "light",
        publicProfile: true,
        twoFactorAuth: false,
        emailVerified: true,
        notificationPreferences: {
            email: true,
            push: false,
            weeklyUpdates: true
        }
    },
    activityLogs: [
        { text: "Updated profile details and preferred employment location.", date: "2026-06-25 10:20" },
        { text: "Uploaded new active resume version (v2).", date: "2026-06-20 14:15" },
        { text: "Unlocked Phase 1 Master achievement badge.", date: "2026-06-18 09:30" }
    ]
};

// Active Profile State
let profileData = JSON.parse(localStorage.getItem('profile_data') || 'null');
if (!profileData) {
    profileData = DEFAULT_PROFILE_DATA;
    localStorage.setItem('profile_data', JSON.stringify(profileData));
}

let activeProfileSubTab = "overview"; // 'overview' | 'details' | 'education' | 'resume' | 'ai-review' | 'security'

document.addEventListener('DOMContentLoaded', () => {
    initProfileModule();
});

function initProfileModule() {
    // Check if profile elements exist
    const wrapper = document.getElementById('profile-views-wrapper');
    if (!wrapper) return;

    // Render navigation and contents
    renderProfileSubTab(activeProfileSubTab);

    // Bind skills inputs
    setupProfileSkillsInput();

    // Setup Drag and drop resume zones
    setupResumeDragZone();
}

// Sub-Tab Switcher
function switchProfileSubTab(tabName) {
    activeProfileSubTab = tabName;
    document.querySelectorAll('.profile-sub-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(`btn-profile-sub-${tabName}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Switch panels visibility
    document.querySelectorAll('.profile-section-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    const activePanel = document.getElementById(`profile-panel-${tabName}`);
    if (activePanel) activePanel.classList.add('active');

    renderProfileSubTab(tabName);
}

function renderProfileSubTab(tabName) {
    if (tabName === 'overview') {
        renderProfileOverview();
    } else if (tabName === 'details') {
        loadProfileDetailsForm();
    } else if (tabName === 'education') {
        loadEducationForm();
        renderCertificationsTable();
        renderAchievementsList();
    } else if (tabName === 'resume') {
        renderResumeManagement();
    } else if (tabName === 'ai-review') {
        runAIProfileAudit();
    } else if (tabName === 'security') {
        loadAccountSettings();
    }
}

// ==========================================
// OVERVIEW TAB ENGINE
// ==========================================
function renderProfileOverview() {
    // 1. Header Information
    document.getElementById('overview-photo').src = profileData.personal.photoUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80";
    document.getElementById('overview-name').textContent = escapeHtml(profileData.personal.name);
    document.getElementById('overview-headline').textContent = escapeHtml(profileData.personal.headline);
    
    const contactRow = document.getElementById('overview-contact-row');
    contactRow.innerHTML = `
        <span><i class="fa-solid fa-envelope"></i> ${escapeHtml(profileData.personal.email)}</span>
        <span><i class="fa-solid fa-phone"></i> ${escapeHtml(profileData.personal.phone)}</span>
        <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(profileData.personal.location)}</span>
        <span><i class="fa-brands fa-linkedin"></i> <a href="#" style="color:var(--text-secondary); text-decoration:none;">LinkedIn</a></span>
        <span><i class="fa-brands fa-github"></i> <a href="#" style="color:var(--text-secondary); text-decoration:none;">GitHub</a></span>
    `;

    // 2. Completion Percentage
    const pct = calculateProfileCompletion();
    const ring = document.getElementById('completion-progress-ring');
    if (ring) {
        ring.style.background = `conic-gradient(var(--accent-primary) 0% ${pct}%, var(--border-color) ${pct}% 100%)`;
    }
    const valText = document.getElementById('completion-progress-val');
    if (valText) {
        valText.textContent = `${pct}%`;
    }

    // 3. Statistics Accumulator
    const trackerJobsRaw = localStorage.getItem('tracker_jobs');
    const jobs = trackerJobsRaw ? JSON.parse(trackerJobsRaw) : [];
    const submittedCount = jobs.length > 0 ? jobs.length : 4;
    const interviewsCount = jobs.length > 0 ? jobs.filter(j => j.status === 'interviewing').length : 2;

    const certsCount = profileData.certifications.length;
    
    // Default coding challenges/aptitude checks
    const codingChallenges = 56;
    const aptitudeSolves = 142;
    const streakVal = 9;

    document.getElementById('stat-prof-submitted').textContent = submittedCount;
    document.getElementById('stat-prof-interviews').textContent = interviewsCount;
    document.getElementById('stat-prof-certs').textContent = certsCount;
    document.getElementById('stat-prof-coding').textContent = codingChallenges;
    document.getElementById('stat-prof-aptitude').textContent = aptitudeSolves;
    document.getElementById('stat-prof-streak').textContent = `${streakVal} Days`;

    // 4. Badges Render
    const badgeContainer = document.getElementById('overview-badges-grid');
    badgeContainer.innerHTML = '';
    
    const allPossibleBadges = [
        { key: "First Step", icon: "fa-solid fa-flag", color: "unlocked", desc: "Started your first placement learning module roadmap." },
        { key: "Phase 1 Master", icon: "fa-solid fa-check-double", color: "unlocked", desc: "Completed all foundational stage checkpoints." },
        { key: "Ready to Scan", icon: "fa-solid fa-radar", color: "unlocked", desc: "Ran a resume fit evaluation scoring above 80% compatibility." },
        { key: "Offer Obtained", icon: "fa-solid fa-award", color: "locked", desc: "Recieved a verified career employment opportunity." },
        { key: "Top Prepared", icon: "fa-solid fa-bolt", color: "locked", desc: "Completed 50+ mock questions and 10+ code assessments." }
    ];

    allPossibleBadges.forEach(badge => {
        const item = document.createElement('div');
        item.className = 'badge-item-wrapper';
        item.innerHTML = `
            <div class="badge-item-icon ${badge.color === 'unlocked' ? 'unlocked' : ''}">
                <i class="${badge.icon}"></i>
                <div class="badge-tooltip"><strong>${badge.key}</strong><br>${badge.desc}</div>
            </div>
            <span class="badge-item-name">${badge.key}</span>
        `;
        badgeContainer.appendChild(item);
    });

    // 5. Activity Timeline
    const timeline = document.getElementById('overview-timeline-logs');
    timeline.innerHTML = '';
    profileData.activityLogs.slice(0, 3).forEach(log => {
        const row = document.createElement('div');
        row.className = 'activity-log-row';
        row.innerHTML = `
            <span style="color:var(--text-secondary); font-weight:600;"><i class="fa-solid fa-circle-dot" style="font-size:0.5rem; color:var(--accent-primary); margin-right:0.4rem;"></i> ${escapeHtml(log.text)}</span>
            <span style="color:var(--text-muted);">${log.date}</span>
        `;
        timeline.appendChild(row);
    });
}

function calculateProfileCompletion() {
    let score = 0;
    const personal = profileData.personal;
    const professional = profileData.professional;
    const education = profileData.education;

    if (personal.name) score += 10;
    if (personal.headline) score += 10;
    if (personal.email) score += 10;
    if (personal.phone) score += 10;
    if (personal.location) score += 10;
    if (personal.linkedin) score += 10;
    
    if (professional.preferredRole) score += 10;
    if (professional.skills && professional.skills.length > 0) score += 10;
    
    if (education.degree) score += 10;
    if (education.school) score += 10;

    return score;
}

// ==========================================
// PERSONAL & CAREER DETAILS TAB
// ==========================================
function loadProfileDetailsForm() {
    const personal = profileData.personal;
    const professional = profileData.professional;

    document.getElementById('edit-prof-name').value = personal.name || '';
    document.getElementById('edit-prof-headline').value = personal.headline || '';
    document.getElementById('edit-prof-email').value = personal.email || '';
    document.getElementById('edit-prof-phone').value = personal.phone || '';
    document.getElementById('edit-prof-dob').value = personal.dob || '';
    document.getElementById('edit-prof-location').value = personal.location || '';
    document.getElementById('edit-prof-linkedin').value = personal.linkedin || '';
    document.getElementById('edit-prof-github').value = personal.github || '';
    document.getElementById('edit-prof-portfolio').value = personal.portfolio || '';

    document.getElementById('edit-prof-role').value = professional.currentRole || '';
    document.getElementById('edit-prof-level').value = professional.experienceLevel || '';
    document.getElementById('edit-prof-pref-role').value = professional.preferredRole || '';
    document.getElementById('edit-prof-industry').value = professional.industry || '';
    document.getElementById('edit-prof-objective').value = professional.objective || '';
    document.getElementById('edit-prof-pref-loc').value = professional.preferredLocation || '';
    document.getElementById('edit-prof-preference').value = professional.employmentPreference || '';

    // Render skills tags
    renderSkillsChips();
}

function savePersonalProfessionalDetails() {
    const personal = profileData.personal;
    const professional = profileData.professional;

    personal.name = document.getElementById('edit-prof-name').value.trim();
    personal.headline = document.getElementById('edit-prof-headline').value.trim();
    personal.email = document.getElementById('edit-prof-email').value.trim();
    personal.phone = document.getElementById('edit-prof-phone').value.trim();
    personal.dob = document.getElementById('edit-prof-dob').value;
    personal.location = document.getElementById('edit-prof-location').value.trim();
    personal.linkedin = document.getElementById('edit-prof-linkedin').value.trim();
    personal.github = document.getElementById('edit-prof-github').value.trim();
    personal.portfolio = document.getElementById('edit-prof-portfolio').value.trim();

    professional.currentRole = document.getElementById('edit-prof-role').value.trim();
    professional.experienceLevel = document.getElementById('edit-prof-level').value;
    professional.preferredRole = document.getElementById('edit-prof-pref-role').value.trim();
    professional.industry = document.getElementById('edit-prof-industry').value.trim();
    professional.objective = document.getElementById('edit-prof-objective').value.trim();
    professional.preferredLocation = document.getElementById('edit-prof-pref-loc').value.trim();
    professional.employmentPreference = document.getElementById('edit-prof-preference').value;

    addActivityLog("Updated personal information and professional settings.");
    localStorage.setItem('profile_data', JSON.stringify(profileData));
    
    alert('Personal and Career Details saved successfully!');
    switchProfileSubTab('overview');
}

// SKILLS CHIP HANDLER
function setupProfileSkillsInput() {
    const input = document.getElementById('skills-chip-text-input');
    if (!input) return;

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const val = input.value.trim().replace(/,/g, '');
            if (val && !profileData.professional.skills.includes(val)) {
                profileData.professional.skills.push(val);
                renderSkillsChips();
                input.value = '';
            }
        }
    });
}

function renderSkillsChips() {
    const container = document.getElementById('profile-skills-chips-feed');
    if (!container) return;

    container.innerHTML = '';
    profileData.professional.skills.forEach(skill => {
        const chip = document.createElement('span');
        chip.className = 'profile-skill-chip';
        chip.innerHTML = `${escapeHtml(skill)} <i class="fa-solid fa-xmark" onclick="removeProfileSkill('${escapeHtml(skill)}')"></i>`;
        container.appendChild(chip);
    });
}

function removeProfileSkill(skillName) {
    profileData.professional.skills = profileData.professional.skills.filter(s => s !== skillName);
    renderSkillsChips();
}

// ==========================================
// EDUCATION & CREDENTIALS TAB
// ==========================================
function loadEducationForm() {
    const edu = profileData.education;
    document.getElementById('edit-edu-degree').value = edu.degree || '';
    document.getElementById('edit-edu-school').value = edu.school || '';
    document.getElementById('edit-edu-year').value = edu.gradYear || '';
    document.getElementById('edit-edu-cgpa').value = edu.cgpa || '';
    document.getElementById('edit-edu-quals').value = edu.additionalQualifications || '';
}

function saveEducationDetails() {
    const edu = profileData.education;
    edu.degree = document.getElementById('edit-edu-degree').value.trim();
    edu.school = document.getElementById('edit-edu-school').value.trim();
    edu.gradYear = document.getElementById('edit-edu-year').value.trim();
    edu.cgpa = document.getElementById('edit-edu-cgpa').value.trim();
    edu.additionalQualifications = document.getElementById('edit-edu-quals').value.trim();

    addActivityLog("Updated academic credentials history.");
    localStorage.setItem('profile_data', JSON.stringify(profileData));
    
    alert('Education qualifications saved successfully!');
}

// DYNAMIC CERTIFICATIONS TABLE (CRUD)
function renderCertificationsTable() {
    const table = document.getElementById('profile-certs-table-body');
    if (!table) return;

    table.innerHTML = '';
    if (profileData.certifications.length === 0) {
        table.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted); font-style:italic;">No certifications listed. Add your first certificate below.</td></tr>`;
        return;
    }

    profileData.certifications.forEach(cert => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-weight:700; color:var(--text-primary);">${escapeHtml(cert.name)}</td>
            <td>${escapeHtml(cert.issuer)}</td>
            <td>${cert.issueDate} ${cert.expiryDate ? `to ${cert.expiryDate}` : '(No Expiration)'}</td>
            <td><code>${escapeHtml(cert.credentialId || 'N/A')}</code></td>
            <td style="text-align:right;">
                <button class="btn btn-outline" style="padding:0.25rem 0.5rem; font-size:0.7rem;" onclick="deleteCertificate('${cert.id}')"><i class="fa-solid fa-trash-can"></i> Delete</button>
            </td>
        `;
        table.appendChild(tr);
    });
}

function addNewCertification() {
    const name = document.getElementById('form-cert-name').value.trim();
    const issuer = document.getElementById('form-cert-issuer').value.trim();
    const date = document.getElementById('form-cert-date').value;
    const expiry = document.getElementById('form-cert-expiry').value;
    const credId = document.getElementById('form-cert-id').value.trim();

    if (!name || !issuer) {
        alert('Certification Name and Issuing Organization are required fields.');
        return;
    }

    const newCert = {
        id: `cert-${Date.now()}`,
        name,
        issuer,
        issueDate: date || new Date().toISOString().split('T')[0],
        expiryDate: expiry,
        credentialId: credId,
        url: "",
        filename: ""
    };

    profileData.certifications.push(newCert);
    addActivityLog(`Added certification: ${name}.`);
    localStorage.setItem('profile_data', JSON.stringify(profileData));
    
    // Clear inputs
    document.getElementById('form-cert-name').value = '';
    document.getElementById('form-cert-issuer').value = '';
    document.getElementById('form-cert-date').value = '';
    document.getElementById('form-cert-expiry').value = '';
    document.getElementById('form-cert-id').value = '';

    renderCertificationsTable();
}

function deleteCertificate(id) {
    if (confirm('Are you sure you want to delete this certification?')) {
        const cert = profileData.certifications.find(c => c.id === id);
        profileData.certifications = profileData.certifications.filter(c => c.id !== id);
        addActivityLog(`Deleted certification: ${cert ? cert.name : id}.`);
        localStorage.setItem('profile_data', JSON.stringify(profileData));
        renderCertificationsTable();
    }
}

// DYNAMIC ACHIEVEMENTS & AWARDS
function renderAchievementsList() {
    const list = document.getElementById('profile-achievements-list');
    if (!list) return;

    list.innerHTML = '';
    if (profileData.achievements.length === 0) {
        list.innerHTML = `<div style="text-align:center; color:var(--text-muted); font-style:italic; font-size:0.8rem; padding:1rem 0;">No achievements listed. Add your awards and publications below.</div>`;
        return;
    }

    profileData.achievements.forEach(ach => {
        const row = document.createElement('div');
        row.style.background = 'var(--bg-primary)';
        row.style.border = '1px solid var(--border-color)';
        row.style.borderRadius = 'var(--radius-sm)';
        row.style.padding = '0.75rem 1rem';
        row.style.marginBottom = '0.5rem';
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'flex-start';

        row.innerHTML = `
            <div>
                <span class="tag tag-strength" style="font-size:0.6rem; padding:0.1rem 0.35rem; text-transform:uppercase; margin-bottom:0.25rem; display:inline-block;">${escapeHtml(ach.type)}</span>
                <h5 style="font-size:0.85rem; margin-bottom:0.15rem;">${escapeHtml(ach.title)}</h5>
                <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:0.15rem;">${escapeHtml(ach.desc)}</p>
                <small style="font-size:0.65rem; color:var(--text-muted);">${ach.date}</small>
            </div>
            <button class="btn btn-outline" style="padding:0.2rem 0.4rem; font-size:0.65rem;" onclick="deleteAchievement('${ach.id}')"><i class="fa-solid fa-xmark"></i></button>
        `;
        list.appendChild(row);
    });
}

function addNewAchievement() {
    const type = document.getElementById('form-ach-type').value;
    const title = document.getElementById('form-ach-title').value.trim();
    const date = document.getElementById('form-ach-date').value;
    const desc = document.getElementById('form-ach-desc').value.trim();

    if (!title || !desc) {
        alert('Achievement title and description details are required.');
        return;
    }

    const newAch = {
        id: `ach-${Date.now()}`,
        type,
        title,
        date: date || new Date().toISOString().split('T')[0],
        desc
    };

    profileData.achievements.push(newAch);
    addActivityLog(`Added achievement: ${title}.`);
    localStorage.setItem('profile_data', JSON.stringify(profileData));

    // Reset inputs
    document.getElementById('form-ach-title').value = '';
    document.getElementById('form-ach-date').value = '';
    document.getElementById('form-ach-desc').value = '';

    renderAchievementsList();
}

function deleteAchievement(id) {
    if (confirm('Remove this achievement record?')) {
        const ach = profileData.achievements.find(a => a.id === id);
        profileData.achievements = profileData.achievements.filter(a => a.id !== id);
        addActivityLog(`Removed achievement record: ${ach ? ach.title : id}.`);
        localStorage.setItem('profile_data', JSON.stringify(profileData));
        renderAchievementsList();
    }
}

// ==========================================
// RESUME MANAGEMENT TAB
// ==========================================
function renderResumeManagement() {
    const list = document.getElementById('profile-resumes-list-body');
    if (!list) return;

    list.innerHTML = '';
    profileData.resumes.forEach(res => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight:700; color:${res.active ? 'var(--accent-primary)' : 'var(--text-primary)'};">
                    <i class="fa-solid fa-file-pdf"></i> ${escapeHtml(res.name)} 
                    ${res.active ? '<span class="tag tag-strength" style="font-size:0.6rem; padding:0.1rem 0.3rem; margin-left:0.25rem;">Active</span>' : ''}
                </div>
            </td>
            <td>${res.date}</td>
            <td>${res.size}</td>
            <td>
                <div class="flex-between" style="width:100px; gap:0.5rem;">
                    <div style="height:4px; background:var(--border-color); flex-grow:1; border-radius:2px; overflow:hidden;">
                        <div style="width:${res.score}%; height:100%; background:${res.score >= 80 ? 'var(--success)' : 'var(--warning)'};"></div>
                    </div>
                    <span style="font-size:0.7rem; font-weight:700;">${res.score}%</span>
                </div>
            </td>
            <td style="text-align:right;">
                ${!res.active ? `<button class="btn btn-outline" style="padding:0.2rem 0.4rem; font-size:0.65rem;" onclick="activateResumeVersion('${res.id}')">Make Active</button>` : ''}
                <button class="btn btn-outline" style="padding:0.2rem 0.4rem; font-size:0.65rem;" onclick="deleteResumeVersion('${res.id}')"><i class="fa-solid fa-trash-can"></i></button>
            </td>
        `;
        list.appendChild(tr);
    });

    // Populate active summary resume details
    const activeRes = profileData.resumes.find(r => r.active);
    document.getElementById('active-resume-title-summary').textContent = activeRes ? activeRes.name : "None Selected";
    document.getElementById('active-resume-score-summary').textContent = activeRes ? `${activeRes.score}% Compatibility` : "N/A";
}

function activateResumeVersion(id) {
    profileData.resumes.forEach(res => {
        res.active = (res.id === id);
    });
    addActivityLog("Changed active resume version.");
    localStorage.setItem('profile_data', JSON.stringify(profileData));
    renderResumeManagement();
}

function deleteResumeVersion(id) {
    if (profileData.resumes.length <= 1) {
        alert('You must keep at least one resume profile version on record.');
        return;
    }
    if (confirm('Delete this resume file version permanently?')) {
        const deleted = profileData.resumes.find(r => r.id === id);
        profileData.resumes = profileData.resumes.filter(r => r.id !== id);
        
        // If we deleted the active resume, make the first one active
        if (deleted && deleted.active) {
            profileData.resumes[0].active = true;
        }

        addActivityLog(`Deleted resume file: ${deleted ? deleted.name : id}.`);
        localStorage.setItem('profile_data', JSON.stringify(profileData));
        renderResumeManagement();
    }
}

// Drag & Drop Resume Simulator
function setupResumeDragZone() {
    const area = document.getElementById('profile-resume-dragzone');
    const input = document.getElementById('profile-resume-fileinput');
    if (!area || !input) return;

    area.addEventListener('click', () => input.click());

    ['dragenter', 'dragover'].forEach(name => {
        area.addEventListener(name, (e) => {
            e.preventDefault();
            area.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(name => {
        area.addEventListener(name, (e) => {
            e.preventDefault();
            area.classList.remove('drag-over');
        });
    });

    area.addEventListener('drop', (e) => {
        if (e.dataTransfer.files.length > 0) {
            handleProfileUploadedResume(e.dataTransfer.files[0]);
        }
    });

    input.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleProfileUploadedResume(e.target.files[0]);
        }
    });
}

function handleProfileUploadedResume(file) {
    // Generate simulated version entry
    const newRes = {
        id: `res-${Date.now()}`,
        name: file.name,
        date: new Date().toISOString().split('T')[0],
        size: `${Math.round(file.size / 1024)} KB`,
        score: Math.floor(Math.random() * 20) + 70, // 70-90 score
        active: true
    };

    // Deactivate previous active resumes
    profileData.resumes.forEach(r => r.active = false);
    profileData.resumes.unshift(newRes);

    addActivityLog(`Uploaded new resume version: ${file.name}.`);
    localStorage.setItem('profile_data', JSON.stringify(profileData));
    
    alert(`Resume '${file.name}' simulated upload completed successfully!`);
    renderResumeManagement();
}

function generateProfileShareLink() {
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    const link = `https://careerpilot.io/portfolio/share-${token}`;
    
    // Open a modal or simple prompt to show link
    prompt("Share your public Career Pilot profile link:", link);
}

// ==========================================
// AI PROFILE AUDITOR & REVIEW
// ==========================================
function runAIProfileAudit() {
    const audits = [];
    const personal = profileData.personal;
    const professional = profileData.professional;
    const edu = profileData.education;
    
    let strength = 50;

    // 1. Structural Checks
    if (!personal.phone) {
        audits.push({
            type: "warning",
            title: "Missing contact information: Phone Number",
            desc: "Recruiters reviewing public sharing links prefer standard dial access protocols."
        });
    } else {
        strength += 5;
    }

    if (!personal.portfolio) {
        audits.push({
            type: "info",
            title: "Suggestion: Add portfolio URL",
            desc: "Showcase personal project deployments dynamically by adding a direct link."
        });
    } else {
        strength += 10;
    }

    if (profileData.certifications.length === 0) {
        audits.push({
            type: "warning",
            title: "Missing certifications catalog",
            desc: "Add technology credentials (like AWS, Azure, Google Cloud) to boost search visibility."
        });
    } else {
        strength += 10;
    }

    // 2. Preferred role alignment check
    const role = (professional.preferredRole || '').toLowerCase();
    const skills = professional.skills.map(s => s.toLowerCase());
    
    if (role.includes("engineer") || role.includes("developer")) {
        // Engineering checklist
        const expected = ["git", "testing", "system design"];
        const missing = expected.filter(s => !skills.includes(s));
        if (missing.length > 0) {
            audits.push({
                type: "warning",
                title: `Skills Gap: Missing core engineering concepts`,
                desc: `Aligning with preferred role: ${professional.preferredRole}. Consider adding skills tags for: ${missing.join(', ')}.`
            });
        } else {
            strength += 10;
        }
    }

    if (audits.length === 0) {
        audits.push({
            type: "success",
            title: "Fantastic profile completeness!",
            desc: "All critical personal, academic, and skills metrics are fully mapped for job compatibility audits."
        });
        strength = 100;
    }

    // Cap strength
    if (strength > 100) strength = 100;

    // Load visuals
    document.getElementById('ai-profile-strength-val').textContent = `${strength}% Strength Rating`;
    document.getElementById('ai-profile-strength-bar').style.width = `${strength}%`;

    const feed = document.getElementById('ai-audit-list-feed');
    feed.innerHTML = '';
    audits.forEach(audit => {
        const item = document.createElement('div');
        item.className = `ai-audit-item audit-${audit.type}`;
        
        let icon = "fa-triangle-exclamation";
        if (audit.type === 'info') icon = "fa-circle-info";
        if (audit.type === 'success') icon = "fa-circle-check";

        item.innerHTML = `
            <i class="fa-solid ${icon} ai-audit-icon"></i>
            <div>
                <strong style="display:block; margin-bottom:0.15rem;">${escapeHtml(audit.title)}</strong>
                <span>${escapeHtml(audit.desc)}</span>
            </div>
        `;
        feed.appendChild(item);
    });

    // Generate skill suggestions based on role
    const suggestionsFeed = document.getElementById('ai-suggested-skills-list');
    suggestionsFeed.innerHTML = '';
    
    let suggestedSkills = ["Docker", "Agile Methodology", "CI/CD Actions"];
    if (role.includes("frontend")) {
        suggestedSkills = ["TypeScript", "TailwindCSS", "Next.js"];
    } else if (role.includes("data") || role.includes("ml")) {
        suggestedSkills = ["Pandas", "Scikit-Learn", "Tableau"];
    }

    suggestedSkills.forEach(skill => {
        const span = document.createElement('span');
        span.className = 'tag tag-topic';
        span.style.cursor = 'pointer';
        span.style.fontSize = '0.7rem';
        span.style.padding = '0.2rem 0.5rem';
        span.innerHTML = `<i class="fa-solid fa-plus"></i> ${skill}`;
        span.addEventListener('click', () => {
            if (!profileData.professional.skills.includes(skill)) {
                profileData.professional.skills.push(skill);
                addActivityLog(`Added skill: ${skill} suggested by AI reviewer.`);
                localStorage.setItem('profile_data', JSON.stringify(profileData));
                runAIProfileAudit();
            }
        });
        suggestionsFeed.appendChild(span);
    });
}

// ==========================================
// SECURITY & ACCOUNT CONFIGS
// ==========================================
function loadAccountSettings() {
    const settings = profileData.settings;
    document.getElementById('sec-opt-public').checked = settings.publicProfile;
    document.getElementById('sec-opt-2fa').checked = settings.twoFactorAuth;
}

function saveAccountSecuritySettings() {
    const settings = profileData.settings;
    const prevPublic = settings.publicProfile;
    const prev2FA = settings.twoFactorAuth;

    settings.publicProfile = document.getElementById('sec-opt-public').checked;
    settings.twoFactorAuth = document.getElementById('sec-opt-2fa').checked;

    if (prevPublic !== settings.publicProfile) {
        addActivityLog(`Public profile settings changed to: ${settings.publicProfile ? 'Public' : 'Private'}.`);
    }

    if (prev2FA !== settings.twoFactorAuth) {
        addActivityLog(`Two-Factor Authentication state changed to: ${settings.twoFactorAuth ? 'Enabled' : 'Disabled'}.`);
    }

    localStorage.setItem('profile_data', JSON.stringify(profileData));
    alert('Security and Account Preferences saved successfully!');
}

function simulatePasswordUpdate() {
    const cur = document.getElementById('sec-curr-pass').value;
    const nw = document.getElementById('sec-new-pass').value;
    const conf = document.getElementById('sec-conf-pass').value;

    if (!cur || !nw || !conf) {
        alert('All password fields are required.');
        return;
    }

    if (nw !== conf) {
        alert('New Password and Confirm Password entries do not match.');
        return;
    }

    addActivityLog("Account credentials security password reset completed.");
    localStorage.setItem('profile_data', JSON.stringify(profileData));
    
    // Clear entries
    document.getElementById('sec-curr-pass').value = '';
    document.getElementById('sec-new-pass').value = '';
    document.getElementById('sec-conf-pass').value = '';

    alert('Account password updated successfully!');
}

// ==========================================
// GENERAL HELPERS
// ==========================================
function addActivityLog(text) {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    profileData.activityLogs.unshift({ text, date: dateStr });
    
    // Cap at 10 logs
    if (profileData.activityLogs.length > 10) {
        profileData.activityLogs.pop();
    }
}

function exportProfilePDF() {
    // Standard print utility. Will launch printing options
    window.print();
}

function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
