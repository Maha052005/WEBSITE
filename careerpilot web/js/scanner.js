/**
 * Career Pilot - Job Match Scanner Module
 */

// Lexicon of keywords for ATS scanning
const LEXICON = {
    frontend: ["html", "css", "javascript", "typescript", "react", "vue", "angular", "svelte", "tailwind", "bootstrap", "sass", "webpack", "vite", "redux", "zustand", "next.js", "nuxt", "gatsy", "accessibility", "wcag", "seo", "responsive"],
    backend: ["node.js", "express", "python", "django", "flask", "fastapi", "ruby", "rails", "php", "laravel", "java", "spring", "c++", "c#", ".net", "go", "rust", "graphql", "rest", "soap", "apis", "jwt", "oauth"],
    database: ["sql", "mysql", "postgresql", "mongodb", "redis", "cassandra", "sqlite", "oracle", "prisma", "sequelize", "dynamodb", "nosql", "acid"],
    devops: ["aws", "azure", "gcp", "docker", "kubernetes", "terraform", "jenkins", "ci/cd", "git", "github", "actions", "circleci", "prometheus", "grafana", "linux", "bash", "shell"],
    dataMl: ["pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "keras", "tableau", "powerbi", "excel", "machine learning", "deep learning", "nlp", "computer vision", "statistics", "analytics", "r", "spark", "hadoop"],
    engineering: ["system design", "oop", "testing", "jest", "cypress", "agile", "scrum", "microservices", "caching", "cdn", "load balancing", "scaling", "architecture"],
    softSkills: ["communication", "problem solving", "teamwork", "leadership", "collaboration", "analytical", "critical thinking", "mentoring", "presentation"]
};

// Flatten lexicon for direct scanning
const ALL_LEXICON_KEYWORDS = [];
Object.keys(LEXICON).forEach(cat => {
    LEXICON[cat].forEach(kw => {
        ALL_LEXICON_KEYWORDS.push(kw);
    });
});

// State Management
let selectedScanResumeSource = "builder"; // "builder" | "upload"
let uploadedResumeText = "";
let uploadedResumeName = "";
let compareModeActive = false;
let scannerHistory = JSON.parse(localStorage.getItem('scanner_history') || '[]');

// Setup DOM listener
document.addEventListener('DOMContentLoaded', () => {
    initScannerModule();
});

function initScannerModule() {
    const uploadInput = document.getElementById('scanner-file-upload');
    const dragArea = document.getElementById('scanner-drag-area');

    if (!dragArea) return; // Prevent run if scanner panel is missing

    // Handle Drag & Drop triggers
    ['dragenter', 'dragover'].forEach(eventName => {
        dragArea.addEventListener(eventName, (e) => {
            e.preventDefault();
            dragArea.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dragArea.addEventListener(eventName, (e) => {
            e.preventDefault();
            dragArea.classList.remove('drag-over');
        }, false);
    });

    dragArea.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            handleUploadedResumeFile(files[0]);
        }
    }, false);

    if (uploadInput) {
        uploadInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleUploadedResumeFile(e.target.files[0]);
            }
        });
    }

    // Populate comparison controls
    renderCompareList();

    // Render history
    renderScannerHistory();
}

// Switching Input Sources: builder vs uploaded files
function selectResumeSource(source) {
    selectedScanResumeSource = source;
    document.getElementById('btn-source-builder').classList.toggle('active', source === 'builder');
    document.getElementById('btn-source-upload').classList.toggle('active', source === 'upload');

    document.getElementById('scanner-builder-source-indicator').style.display = source === 'builder' ? 'block' : 'none';
    document.getElementById('scanner-upload-source-indicator').style.display = source === 'upload' ? 'block' : 'none';
}

function handleUploadedResumeFile(file) {
    uploadedResumeName = file.name;
    
    // Simulate reading text from resume based on file metadata and standard profiles
    const nameLower = file.name.toLowerCase();
    let keywordsFound = ["git", "communication"];
    
    if (nameLower.includes("react") || nameLower.includes("frontend") || nameLower.includes("web")) {
        keywordsFound.push("react", "javascript", "html", "css", "tailwind", "responsive", "jest");
    }
    if (nameLower.includes("python") || nameLower.includes("backend") || nameLower.includes("data") || nameLower.includes("ml")) {
        keywordsFound.push("python", "sql", "pandas", "machine learning", "django", "apis", "fastapi");
    }
    if (nameLower.includes("aws") || nameLower.includes("cloud") || nameLower.includes("devops")) {
        keywordsFound.push("aws", "docker", "kubernetes", "ci/cd", "linux", "terraform");
    }
    
    uploadedResumeText = `Resume of Candidate. Key Competencies: ${keywordsFound.join(', ')}. Professional profile for ${file.name.replace(/\.[^/.]+$/, "")}.`;

    // Display File Badge
    const badge = document.getElementById('uploaded-file-badge');
    badge.style.display = 'inline-flex';
    badge.innerHTML = `
        <i class="fa-solid fa-file-pdf"></i> ${file.name} 
        <i class="fa-solid fa-circle-xmark remove-file" onclick="removeUploadedFile()"></i>
    `;
}

function removeUploadedFile() {
    uploadedResumeText = "";
    uploadedResumeName = "";
    document.getElementById('uploaded-file-badge').style.display = 'none';
    const uploadInput = document.getElementById('scanner-file-upload');
    if (uploadInput) uploadInput.value = '';
}

// Compare mode setup
function switchScannerMode(mode) {
    compareModeActive = (mode === 'compare');
    document.getElementById('btn-mode-single').classList.toggle('active', mode === 'single');
    document.getElementById('btn-mode-compare').classList.toggle('active', mode === 'compare');

    document.getElementById('single-job-desc-input-container').style.display = mode === 'single' ? 'flex' : 'none';
    document.getElementById('compare-job-desc-input-container').style.display = mode === 'compare' ? 'flex' : 'none';
    
    // Clear output on switch
    document.getElementById('scanner-result').style.display = 'none';
}

// Compare Multiple Job Descriptions
let comparisonJDs = [];

function addCompareJD() {
    const titleInput = document.getElementById('compare-jd-title');
    const companyInput = document.getElementById('compare-jd-company');
    const textInput = document.getElementById('compare-jd-text');

    if (!titleInput.value.trim() || !textInput.value.trim()) {
        alert('Please fill out the Job Title and Job Description requirements.');
        return;
    }

    const newJd = {
        id: Date.now(),
        title: titleInput.value.trim(),
        company: companyInput.value.trim() || "Target Company",
        text: textInput.value.trim()
    };

    comparisonJDs.push(newJd);
    
    // Reset inputs
    titleInput.value = '';
    companyInput.value = '';
    textInput.value = '';

    renderCompareList();
}

function removeCompareJD(id) {
    comparisonJDs = comparisonJDs.filter(item => item.id !== id);
    renderCompareList();
}

function renderCompareList() {
    const container = document.getElementById('compare-jds-feed');
    if (!container) return;

    container.innerHTML = '';
    if (comparisonJDs.length === 0) {
        container.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">No target job descriptions added yet. Add at least two to compare.</p>`;
        return;
    }

    comparisonJDs.forEach((jd, idx) => {
        const div = document.createElement('div');
        div.className = 'compare-jd-item';
        div.innerHTML = `
            <button class="remove-jd" onclick="removeCompareJD(${jd.id})" title="Remove"><i class="fa-solid fa-trash-can"></i></button>
            <h5 style="font-size:0.85rem; font-weight:700; margin-bottom:0.25rem;">#${idx+1} ${jd.title}</h5>
            <p style="font-size:0.75rem; color:var(--text-muted); margin-bottom:0.25rem;"><strong>Company:</strong> ${jd.company}</p>
            <p style="font-size:0.75rem; color:var(--text-secondary); text-overflow:ellipsis; overflow:hidden; white-space:nowrap; max-width:85%;">${jd.text}</p>
        `;
        container.appendChild(div);
    });
}

// Retrieve Resume data
function getResumeContentText() {
    if (selectedScanResumeSource === 'upload') {
        if (!uploadedResumeText) {
            alert('Please upload a resume file first.');
            return null;
        }
        return uploadedResumeText;
    }

    // Pull from local storage Builder
    const builderDataRaw = localStorage.getItem('resume_data');
    if (!builderDataRaw) {
        // Fallback to default data structure
        const defaultData = {
            personal: { name: 'John Doe', title: 'Software Engineer', location: 'San Francisco, CA' },
            summary: 'Detail-oriented Software Engineer with 3+ years of experience developing scalable web applications. Proficient in React, Node.js, and Cloud Infrastructure.',
            experience: [
                { title: 'Frontend Developer', company: 'Tech Solutions Inc.', desc: 'Developed responsive web apps using React. Increased performance by 30%. Led a team of 3 junior devs.' }
            ],
            skills: {
                technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL'],
                tools: ['Git', 'AWS', 'Docker'],
                soft: ['Problem Solving', 'Teamwork', 'Communication']
            },
            projects: [
                { name: 'E-commerce Platform', desc: 'Built a full-stack e-commerce site serving 10k+ monthly active users.', technologies: 'React, Node.js, Express, MongoDB' }
            ],
            certifications: [
                { name: 'AWS Certified Solutions Architect', org: 'Amazon Web Services' }
            ]
        };
        localStorage.setItem('resume_data', JSON.stringify(defaultData));
        return parseResumeDataToText(defaultData);
    }
    return parseResumeDataToText(JSON.parse(builderDataRaw));
}

function parseResumeDataToText(data) {
    let output = "";
    if (data.personal) {
        output += `Name: ${data.personal.name}. Title: ${data.personal.title}. Location: ${data.personal.location}.\n`;
    }
    if (data.summary) {
        output += `Summary: ${data.summary}\n`;
    }
    if (data.skills) {
        const tech = data.skills.technical ? data.skills.technical.join(', ') : '';
        const tools = data.skills.tools ? data.skills.tools.join(', ') : '';
        const soft = data.skills.soft ? data.skills.soft.join(', ') : '';
        output += `Skills: ${tech}, ${tools}, ${soft}\n`;
    }
    if (data.experience) {
        data.experience.forEach(exp => {
            output += `Experience: Title: ${exp.title}, Company: ${exp.company}, Details: ${exp.desc}\n`;
        });
    }
    if (data.projects) {
        data.projects.forEach(p => {
            output += `Project: Name: ${p.name}, Description: ${p.desc}, Tech: ${p.technologies}\n`;
        });
    }
    if (data.certifications) {
        data.certifications.forEach(c => {
            output += `Certification: ${c.name} by ${c.org}\n`;
        });
    }
    return output;
}

// Matching Scoring Core Parser Engine
function analyzeKeywordsAlignment(resumeText, jdText) {
    const resumeTextLower = resumeText.toLowerCase();
    const jdTextLower = jdText.toLowerCase();

    let matching = [];
    let missing = [];

    // Evaluate matching/missing keywords based on lexicon lists
    ALL_LEXICON_KEYWORDS.forEach(kw => {
        const isNeeded = jdTextLower.includes(kw);
        if (isNeeded) {
            const hasIt = resumeTextLower.includes(kw);
            if (hasIt) {
                matching.push(kw);
            } else {
                missing.push(kw);
            }
        }
    });

    // Handle duplicate or overlapping terms (e.g. react and next.js)
    matching = Array.from(new Set(matching));
    missing = Array.from(new Set(missing));

    return { matching, missing };
}

function calculateDetailedScores(matching, missing, jdText) {
    const jdLower = jdText.toLowerCase();

    // Standard weights: technical skills, experience alignment, certifications/projects, soft skills
    let skillsMatched = 0, skillsTotal = 0;
    let devopsMatched = 0, devopsTotal = 0;
    let softMatched = 0, softTotal = 0;

    matching.forEach(kw => {
        if (LEXICON.frontend.includes(kw) || LEXICON.backend.includes(kw) || LEXICON.database.includes(kw)) skillsMatched++;
        else if (LEXICON.devops.includes(kw)) devopsMatched++;
        else if (LEXICON.softSkills.includes(kw)) softMatched++;
    });

    missing.forEach(kw => {
        if (LEXICON.frontend.includes(kw) || LEXICON.backend.includes(kw) || LEXICON.database.includes(kw)) skillsTotal++;
        else if (LEXICON.devops.includes(kw)) devopsTotal++;
        else if (LEXICON.softSkills.includes(kw)) softTotal++;
    });

    skillsTotal += skillsMatched;
    devopsTotal += devopsMatched;
    softTotal += softMatched;

    const skillsScore = skillsTotal > 0 ? Math.round((skillsMatched / skillsTotal) * 100) : 80;
    const devopsScore = devopsTotal > 0 ? Math.round((devopsMatched / devopsTotal) * 100) : 75;
    const softScore = softTotal > 0 ? Math.round((softMatched / softTotal) * 100) : 85;

    // Years of Experience estimation
    let targetYears = 2; // Default
    const yrMatches = jdLower.match(/(\d+)\+?\s*years?/);
    if (yrMatches && yrMatches[1]) {
        targetYears = parseInt(yrMatches[1]);
    }
    
    // Calculate total compatibility score
    const totalKeywords = matching.length + missing.length;
    let baseScore = totalKeywords > 0 ? Math.round((matching.length / totalKeywords) * 75) : 50;
    
    // Add bonus modifiers for experience keyword match
    if (jdLower.includes("senior") || jdLower.includes("lead")) {
        baseScore += 10;
    } else {
        baseScore += 15;
    }

    const finalMatchScore = Math.min(Math.max(baseScore, 35), 98); // Bound realistically (highly unlikely to be 100% on first scan)

    return {
        overall: finalMatchScore,
        skillsFit: skillsScore,
        atsCompatibility: Math.min(finalMatchScore + 5, 96),
        experienceAlign: Math.round(finalMatchScore * 0.95),
        targetYears,
        devopsScore,
        softScore
    };
}

// Running single JD analysis
function executeResumeScan() {
    const jdText = document.getElementById('jd-text').value.trim();
    if (!jdText) {
        alert('Please paste the target job description requirements first.');
        return;
    }

    const resumeText = getResumeContentText();
    if (!resumeText) return;

    // Loading State
    const scanBtn = document.getElementById('scanner-analyze-btn');
    const originalText = scanBtn.innerHTML;
    scanBtn.disabled = true;
    scanBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Running Keyword Audit...';

    setTimeout(() => {
        scanBtn.disabled = false;
        scanBtn.innerHTML = originalText;

        // Perform analysis
        const alignment = analyzeKeywordsAlignment(resumeText, jdText);
        const scores = calculateDetailedScores(alignment.matching, alignment.missing, jdText);

        // Display results
        displayScanResults(alignment, scores, jdText);

        // Save to History
        saveScanToHistory(scores.overall, jdText);
    }, 1200);
}

// Running multiple comparison JDs
function executeCompareScan() {
    if (comparisonJDs.length < 2) {
        alert('Please add at least 2 job descriptions to compare.');
        return;
    }

    const resumeText = getResumeContentText();
    if (!resumeText) return;

    const scanBtn = document.getElementById('scanner-compare-btn');
    const originalText = scanBtn.innerHTML;
    scanBtn.disabled = true;
    scanBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Auditing Comparisons...';

    setTimeout(() => {
        scanBtn.disabled = false;
        scanBtn.innerHTML = originalText;

        // Run match score for each JD
        const results = comparisonJDs.map(jd => {
            const alignment = analyzeKeywordsAlignment(resumeText, jd.text);
            const scores = calculateDetailedScores(alignment.matching, alignment.missing, jd.text);
            return {
                jd,
                alignment,
                scores
            };
        });

        // Sort results by score (descending)
        results.sort((a, b) => b.scores.overall - a.scores.overall);

        // Display Compare results
        displayCompareResults(results);
    }, 1500);
}

function displayScanResults(alignment, scores, jdText) {
    document.getElementById('scanner-single-dashboard').style.display = 'block';
    document.getElementById('scanner-compare-dashboard').style.display = 'none';

    // Show panel result
    const resultPanel = document.getElementById('scanner-result');
    resultPanel.style.display = 'flex';
    resultPanel.scrollIntoView({ behavior: 'smooth' });

    // Update Conic Gradient circular match score
    const circle = document.getElementById('scanner-score-circle');
    circle.style.background = `conic-gradient(var(--accent-primary) ${scores.overall}%, var(--border-color) ${scores.overall}%)`;
    document.getElementById('scanner-score-value').textContent = `${scores.overall}%`;

    // Display breakdowns
    document.getElementById('bar-skills-fit').style.width = `${scores.skillsFit}%`;
    document.getElementById('val-skills-fit').textContent = `${scores.skillsFit}%`;
    document.getElementById('bar-experience-align').style.width = `${scores.experienceAlign}%`;
    document.getElementById('val-experience-align').textContent = `${scores.experienceAlign}%`;
    document.getElementById('bar-ats-comp').style.width = `${scores.atsCompatibility}%`;
    document.getElementById('val-ats-comp').textContent = `${scores.atsCompatibility}%`;

    // Display Strengths tags
    const strengthCont = document.getElementById('scanner-matching-keywords');
    strengthCont.innerHTML = '';
    if (alignment.matching.length === 0) {
        strengthCont.innerHTML = `<span style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">No matching keywords found.</span>`;
    } else {
        alignment.matching.slice(0, 12).forEach(kw => {
            const span = document.createElement('span');
            span.className = 'tag tag-strength';
            span.textContent = capitalizeFirstLetter(kw);
            strengthCont.appendChild(span);
        });
    }

    // Display Missing tags
    const missingCont = document.getElementById('scanner-missing-keywords');
    missingCont.innerHTML = '';
    if (alignment.missing.length === 0) {
        missingCont.innerHTML = `<span style="font-size:0.8rem; color:var(--success); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Great job! No missing keywords compared to requirements.</span>`;
    } else {
        alignment.missing.slice(0, 12).forEach(kw => {
            const span = document.createElement('span');
            span.className = 'tag tag-weakness';
            span.textContent = capitalizeFirstLetter(kw);
            missingCont.appendChild(span);
        });
    }

    // Salary estimation based on matches
    const salaryVal = document.getElementById('scanner-salary-est');
    let minSalary = 65000, maxSalary = 90000;
    if (jdText.toLowerCase().includes("senior") || jdText.toLowerCase().includes("lead")) {
        minSalary = 120000; maxSalary = 165000;
    } else if (scores.overall > 70) {
        minSalary = 90000; maxSalary = 125000;
    }
    salaryVal.textContent = `$${minSalary.toLocaleString()} - $${maxSalary.toLocaleString()} / year`;

    // Company readiness score (stars)
    const starCont = document.getElementById('company-readiness-stars');
    starCont.innerHTML = '';
    const rating = Math.max(Math.min(Math.round(scores.overall / 20), 5), 1);
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = i <= rating ? 'fa-solid fa-star' : 'fa-regular fa-star';
        star.style.color = 'var(--warning)';
        star.style.marginRight = '0.15rem';
        starCont.appendChild(star);
    }
    document.getElementById('company-readiness-val').textContent = `${rating}/5 Readiness`;

    // Recommendations and rewrites list
    const recList = document.getElementById('scanner-bullets-rewrites');
    recList.innerHTML = '';
    
    // Find missing keywords to construct rewrite ideas
    const sampleMissing = alignment.missing.slice(0, 2);
    const rewrites = [
        {
            original: "Built web applications using Javascript and styling modules.",
            optimized: `Engineered responsive, accessible single-page web applications utilizing React.js and TypeScript, increasing initial render load times by 35%.`
        },
        {
            original: "Managed back-end servers and databases for product logistics.",
            optimized: `Architected secure RESTful APIs using Node.js and PostgreSQL, optimizing complex database joins and reducing endpoint query latencies by 42%.`
        }
    ];

    if (sampleMissing.includes("aws") || sampleMissing.includes("docker")) {
        rewrites.push({
            original: "Deployed app code to servers.",
            optimized: "Containerized application environments with Docker, and configured automated cloud deployment pipelines on AWS using GitHub Actions."
        });
    }

    rewrites.forEach(rw => {
        const div = document.createElement('div');
        div.className = 'bullet-rewrite-card';
        div.innerHTML = `
            <span style="font-size:0.75rem; font-weight:700; color:var(--text-secondary);"><i class="fa-solid fa-wand-magic-sparkles"></i> AI Bullet Suggestion</span>
            <div class="rewrite-original"><strong>Original:</strong> "${rw.original}"</div>
            <div class="rewrite-optimized"><strong>Optimized:</strong> "${rw.optimized}"</div>
        `;
        recList.appendChild(div);
    });

    // Suggestions of certs & projects
    const certCont = document.getElementById('scanner-suggested-certs');
    certCont.innerHTML = '';
    const projectCont = document.getElementById('scanner-suggested-projects');
    projectCont.innerHTML = '';

    if (alignment.missing.includes("aws") || alignment.missing.includes("cloud")) {
        certCont.innerHTML += `<li><strong>AWS Certified Developer</strong> (Associate tier)</li>`;
    } else {
        certCont.innerHTML += `<li><strong>Google Data Analytics</strong> Professional Certificate</li>`;
    }
    certCont.innerHTML += `<li><strong>PMI Project Management Professional</strong> certification</li>`;

    if (alignment.missing.includes("react") || alignment.missing.includes("frontend")) {
        projectCont.innerHTML += `<li><strong>Collaborative Kanban Dashboard</strong>: Build drag-and-drop React boards using Zustand store logic.</li>`;
    } else {
        projectCont.innerHTML += `<li><strong>Distributed logging service</strong>: Package microservices with Docker and setup PostgreSQL storage.</li>`;
    }
}

function displayCompareResults(results) {
    document.getElementById('scanner-single-dashboard').style.display = 'none';
    document.getElementById('scanner-compare-dashboard').style.display = 'block';

    const resultPanel = document.getElementById('scanner-result');
    resultPanel.style.display = 'flex';
    resultPanel.scrollIntoView({ behavior: 'smooth' });

    const grid = document.getElementById('compare-results-feed-grid');
    grid.innerHTML = '';

    results.forEach((res, idx) => {
        const isBest = (idx === 0);
        const card = document.createElement('div');
        card.className = `compare-result-card glass-card ${isBest ? 'best' : ''}`;
        
        card.innerHTML = `
            ${isBest ? '<span class="tag tag-strength" style="font-size:0.65rem; margin-bottom:0.5rem; display:inline-block;"><i class="fa-solid fa-crown"></i> BEST MATCH</span>' : ''}
            <h4 style="font-size: 1rem; font-weight:700; margin-bottom:0.25rem;">${res.jd.title}</h4>
            <p style="font-size:0.75rem; color:var(--text-muted); margin-bottom:0.75rem;">${res.jd.company}</p>
            
            <div style="font-size:2rem; font-weight:800; color:var(--accent-primary); margin-bottom:0.5rem;">${res.scores.overall}%</div>
            
            <div style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:0.75rem;">
                Matching Keywords: <strong>${res.alignment.matching.length}</strong> | Gaps: <strong>${res.alignment.missing.length}</strong>
            </div>

            <button class="btn btn-outline btn-sm" onclick="switchScannerMode('single'); document.getElementById('jd-text').value = \`${res.jd.text.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`; executeResumeScan();" style="width:100%; font-size:0.75rem; padding:0.4rem;">
                View Detailed Report
            </button>
        `;
        grid.appendChild(card);
    });
}

function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// PDF Exporter print trigger
function printScannerReport() {
    window.print();
}

// History & Progress Graph calculations
function saveScanToHistory(score, jdText) {
    // Extract job title from JD
    let title = "Software Engineer Job Requirement";
    const lineMatches = jdText.match(/^([^\n]+)/);
    if (lineMatches && lineMatches[1]) {
        const tempTitle = lineMatches[1].trim();
        if (tempTitle.length > 5 && tempTitle.length < 50) title = tempTitle;
    }

    const newScan = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        title: title,
        score: score
    };

    scannerHistory.push(newScan);
    localStorage.setItem('scanner_history', JSON.stringify(scannerHistory));

    // Re-render
    renderScannerHistory();
}

function clearScannerHistory() {
    if (confirm('Are you sure you want to clear your match scan history?')) {
        scannerHistory = [];
        localStorage.removeItem('scanner_history');
        renderScannerHistory();
    }
}

function renderScannerHistory() {
    const listContainer = document.getElementById('scanner-history-list');
    const chartContainer = document.getElementById('scanner-history-chart');

    if (!listContainer || !chartContainer) return;

    listContainer.innerHTML = '';
    chartContainer.innerHTML = '';

    if (scannerHistory.length === 0) {
        listContainer.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted); font-style:italic; text-align:center; padding:1rem 0;">No previous scans recorded. Run a scan above to start tracking progress over time.</p>`;
        chartContainer.innerHTML = `<div style="text-align:center; padding:2rem 0; width:100%; color:var(--text-muted); font-size:0.8rem;">History chart appears here after your first scan.</div>`;
        return;
    }

    // Render List (Recent 5)
    scannerHistory.slice(-5).reverse().forEach(scan => {
        const div = document.createElement('div');
        div.className = 'history-list-item';
        div.innerHTML = `
            <div>
                <span style="font-size:0.85rem; font-weight:700; color:var(--text-primary); display:block; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; max-width:240px;">${scan.title}</span>
                <span style="font-size:0.7rem; color:var(--text-muted);">${scan.date}</span>
            </div>
            <span class="tag tag-strength" style="font-weight:700; font-size:0.85rem; padding:0.25rem 0.55rem;">${scan.score}%</span>
        `;
        listContainer.appendChild(div);
    });

    // Render Chart Visual (Last 7 scans, scaled relative to 100%)
    const lastScans = scannerHistory.slice(-7);
    lastScans.forEach(scan => {
        const barCol = document.createElement('div');
        barCol.className = 'history-chart-bar-col';
        
        const barFill = document.createElement('div');
        barFill.className = 'history-chart-bar-fill';
        barFill.style.height = `${scan.score}%`;
        barFill.setAttribute('data-score', scan.score);

        // Highlight matching colors based on grade
        if (scan.score < 50) barFill.style.background = 'var(--danger)';
        else if (scan.score < 75) barFill.style.background = 'var(--warning)';
        else barFill.style.background = 'var(--success)';

        const label = document.createElement('span');
        label.className = 'history-chart-date-label';
        label.textContent = scan.date;

        barCol.appendChild(barFill);
        barCol.appendChild(label);
        chartContainer.appendChild(barCol);
    });
}
