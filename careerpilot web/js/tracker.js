/**
 * Career Pilot - Job Application Tracker Module JavaScript Logic
 */

// Core Seed Data
const DEFAULT_TRACKER_JOBS = [
    {
        id: "job-stripe",
        company: "Stripe",
        title: "Software Engineer",
        location: "New York, NY",
        empType: "Full-Time",
        date: "2026-06-15",
        description: "Scale core payments processing pipeline and implement localized credit transfer services.",
        source: "LinkedIn",
        recruiter: "Sarah Jenkins (sjenkins@stripe.com)",
        salary: "$130,000 - $160,000",
        resumeUsed: "Software_Eng_v2.pdf",
        coverLetter: "Yes",
        status: "applied",
        priority: "high",
        notes: "Tech stack uses Ruby and Node.js. Focus on concurrency and transactional safety.",
        deadline: "2026-07-15",
        interviewDate: "",
        timeline: [
            { text: "Application submitted online via LinkedIn.", date: "2026-06-15" }
        ]
    },
    {
        id: "job-google",
        company: "Google",
        title: "Associate Engineer",
        location: "Mountain View, CA",
        empType: "Full-Time",
        date: "2026-06-20",
        description: "Support cloud search indexing modules and maintain distributed load balancer rules.",
        source: "Referral",
        recruiter: "David Miller (dmiller@google.com)",
        salary: "$145,000 - $175,000",
        resumeUsed: "Software_Eng_v2.pdf",
        coverLetter: "No",
        status: "interviewing",
        priority: "high",
        notes: "Completed initial recruiter call. Technical screen scheduled for July 2. Focus on system design and algorithms.",
        deadline: "2026-08-01",
        interviewDate: "2026-07-02",
        timeline: [
            { text: "Referral submitted by engineering lead.", date: "2026-06-20" },
            { text: "Recruiter phone screen completed successfully.", date: "2026-06-24" },
            { text: "Moved to technical interview round.", date: "2026-06-24" }
        ]
    },
    {
        id: "job-figma",
        company: "Figma",
        title: "Frontend Developer",
        location: "Remote",
        empType: "Full-Time",
        date: "2026-06-22",
        description: "Optimize vector design rendering pipelines in canvas using React and WebAssembly.",
        source: "Careers Page",
        recruiter: "Emily Davis (emily@figma.com)",
        salary: "$110,000 - $135,000",
        resumeUsed: "Frontend_React_v1.pdf",
        coverLetter: "Yes",
        status: "review",
        priority: "medium",
        notes: "Under review by engineering manager. Applied directly on figma.com/careers.",
        deadline: "2026-07-22",
        interviewDate: "",
        timeline: [
            { text: "Applied via internal careers page.", date: "2026-06-22" }
        ]
    },
    {
        id: "job-notion",
        company: "Notion",
        title: "Software Intern",
        location: "Remote",
        empType: "Internship",
        date: "2026-06-10",
        description: "Help build collaborative workspaces tools and rich block text editors.",
        source: "Indeed",
        recruiter: "Mark Wilson (mwilson@notion.so)",
        salary: "$45 - $55 / hr",
        resumeUsed: "General_Resume.pdf",
        coverLetter: "Yes",
        status: "offered",
        priority: "low",
        notes: "Offer received on June 24. Decision deadline July 5. $50/hr pay rate.",
        deadline: "2026-07-05",
        interviewDate: "",
        timeline: [
            { text: "Applied via Indeed listing.", date: "2026-06-10" },
            { text: "Coding assessment completed.", date: "2026-06-14" },
            { text: "Final interview round completed.", date: "2026-06-22" },
            { text: "Offer received via email.", date: "2026-06-24" }
        ]
    }
];

// Active State
let trackerJobs = JSON.parse(localStorage.getItem('tracker_jobs') || '[]');
if (trackerJobs.length === 0) {
    trackerJobs = DEFAULT_TRACKER_JOBS;
    localStorage.setItem('tracker_jobs', JSON.stringify(trackerJobs));
}

let activeTrackerView = "kanban"; // 'kanban' | 'list' | 'calendar' | 'analytics'
let activeDetailJobId = null;
let activeModalDetailTab = "details"; // 'details' | 'ai' | 'history'

// Calendar Date State
let currentCalYear = new Date().getFullYear();
let currentCalMonth = new Date().getMonth();

document.addEventListener('DOMContentLoaded', () => {
    initTrackerModule();
});

function initTrackerModule() {
    // Populate Views
    renderTrackerView();

    // Setup input listeners for filtering in list view
    const searchBar = document.getElementById('tracker-search-input');
    if (searchBar) {
        searchBar.addEventListener('input', () => {
            renderTrackerListView();
        });
    }
}

// Global View Switcher
function switchTrackerView(viewName) {
    activeTrackerView = viewName;
    document.querySelectorAll('.tracker-view-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(`btn-tracker-view-${viewName}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Hide views
    document.getElementById('tracker-kanban-view').style.display = 'none';
    document.getElementById('tracker-list-view').style.display = 'none';
    document.getElementById('tracker-calendar-view').style.display = 'none';
    document.getElementById('tracker-analytics-view').style.display = 'none';

    // Show selected
    document.getElementById(`tracker-${viewName}-view`).style.display = 'block';

    renderTrackerView();
}

function renderTrackerView() {
    if (activeTrackerView === 'kanban') renderTrackerKanbanView();
    else if (activeTrackerView === 'list') renderTrackerListView();
    else if (activeTrackerView === 'calendar') renderTrackerCalendarView();
    else if (activeTrackerView === 'analytics') renderTrackerAnalyticsView();
}

// ==========================================
// KANBAN BOARD SYSTEM
// ==========================================

function renderTrackerKanbanView() {
    const columns = {
        applied: document.getElementById('kanban-col-applied-cards'),
        review: document.getElementById('kanban-col-review-cards'),
        interviewing: document.getElementById('kanban-col-interview-cards'),
        offered: document.getElementById('kanban-col-offered-cards'),
        archived: document.getElementById('kanban-col-archived-cards')
    };

    // Reset columns HTML
    Object.keys(columns).forEach(status => {
        if (columns[status]) columns[status].innerHTML = '';
    });

    // Populate columns
    trackerJobs.forEach(job => {
        const col = columns[job.status];
        if (!col) return;

        const card = document.createElement('div');
        card.className = 'tracker-kanban-card';
        card.setAttribute('draggable', 'true');
        card.setAttribute('id', job.id);
        
        // Drag events
        card.addEventListener('dragstart', handleJobDragStart);
        
        // Double-click or click to view details modal
        card.addEventListener('click', () => openJobDetailModal(job.id));

        card.innerHTML = `
            <div class="tracker-card-priority-strip priority-${job.priority}"></div>
            <div class="tracker-card-company">${escapeHtml(job.company)}</div>
            <h5 class="tracker-card-role">${escapeHtml(job.title)}</h5>
            <div style="font-size:0.75rem; color:var(--text-secondary); margin-bottom: 0.25rem;"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(job.location)}</div>
            <div class="tracker-card-meta-row">
                <span class="tracker-card-date">${job.date}</span>
                <span class="tracker-card-source-badge">${escapeHtml(job.source)}</span>
            </div>
        `;
        col.appendChild(card);
    });

    // Update Counts
    Object.keys(columns).forEach(status => {
        const col = columns[status];
        const countSpan = document.getElementById(`kanban-count-${status}`);
        if (countSpan && col) {
            countSpan.textContent = col.children.length;
        }
    });

    // Setup dragover dropzones on feeds
    Object.keys(columns).forEach(status => {
        const feed = columns[status];
        if (!feed) return;

        feed.addEventListener('dragover', (e) => {
            e.preventDefault();
            feed.classList.add('drag-over-col');
        });

        feed.addEventListener('dragleave', () => {
            feed.classList.remove('drag-over-col');
        });

        feed.addEventListener('drop', (e) => {
            e.preventDefault();
            feed.classList.remove('drag-over-col');
            const jobId = e.dataTransfer.getData('text/plain');
            moveJobStatus(jobId, status);
        });
    });
}

function handleJobDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.id);
}

function moveJobStatus(jobId, newStatus) {
    const job = trackerJobs.find(j => j.id === jobId);
    if (!job) return;

    if (job.status !== newStatus) {
        // Record timeline event
        const statusLabels = {
            applied: "Applied",
            review: "Moved to Review",
            interviewing: "Moved to Interviewing",
            offered: "Moved to Offered",
            archived: "Moved to Archived"
        };
        job.timeline.push({
            text: `Application status changed to: ${statusLabels[newStatus]}.`,
            date: new Date().toISOString().split('T')[0]
        });
        
        job.status = newStatus;
        localStorage.setItem('tracker_jobs', JSON.stringify(trackerJobs));
        renderTrackerView();
    }
}

// ==========================================
// LIST VIEW SYSTEM
// ==========================================

function renderTrackerListView() {
    const container = document.getElementById('tracker-list-table-body');
    if (!container) return;

    container.innerHTML = '';
    
    // Read search input
    const searchQuery = document.getElementById('tracker-search-input').value.toLowerCase().trim();
    const filterPriority = document.getElementById('tracker-filter-priority').value;
    const filterStatus = document.getElementById('tracker-filter-status').value;

    const filtered = trackerJobs.filter(job => {
        const matchesSearch = job.company.toLowerCase().includes(searchQuery) || 
                              job.title.toLowerCase().includes(searchQuery) || 
                              job.location.toLowerCase().includes(searchQuery);
        
        const matchesPriority = filterPriority === "" || job.priority === filterPriority;
        const matchesStatus = filterStatus === "" || job.status === filterStatus;

        return matchesSearch && matchesPriority && matchesStatus;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); font-style:italic;">No applications found matching filters.</td></tr>`;
        return;
    }

    filtered.forEach(job => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.addEventListener('click', () => openJobDetailModal(job.id));

        const priorityLabel = job.priority.toUpperCase();
        const priorityClass = `priority-${job.priority}`;

        const statusLabels = {
            applied: "Applied",
            review: "Review & Shortlist",
            interviewing: "Interviewing",
            offered: "Offered",
            archived: "Archived"
        };

        tr.innerHTML = `
            <td style="font-weight:700; color:var(--text-primary);">${escapeHtml(job.company)}</td>
            <td>${escapeHtml(job.title)}</td>
            <td>${escapeHtml(job.location)}</td>
            <td>${job.date}</td>
            <td><span class="tag ${priorityClass}" style="color:#ffffff; font-size:0.65rem; padding:0.15rem 0.45rem; font-weight:700;">${priorityLabel}</span></td>
            <td><span class="badge-company">${statusLabels[job.status]}</span></td>
            <td style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(job.salary || 'Not Spec')}</td>
        `;
        container.appendChild(tr);
    });
}

function onListFiltersChanged() {
    renderTrackerListView();
}

// ==========================================
// CALENDAR VIEW SYSTEM
// ==========================================

function renderTrackerCalendarView() {
    const daysGrid = document.getElementById('calendar-days-grid');
    const monthTitle = document.getElementById('calendar-month-name');
    if (!daysGrid || !monthTitle) return;

    daysGrid.innerHTML = '';

    const date = new Date(currentCalYear, currentCalMonth, 1);
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthTitle.textContent = `${monthNames[currentCalMonth]} ${currentCalYear}`;

    // Get calendar cells
    const firstDayIndex = new Date(currentCalYear, currentCalMonth, 1).getDay();
    const lastDayDate = new Date(currentCalYear, currentCalMonth + 1, 0).getDate();
    const prevLastDayDate = new Date(currentCalYear, currentCalMonth, 0).getDate();

    // Print preceding month grey days
    for (let x = firstDayIndex; x > 0; x--) {
        const prevDay = prevLastDayDate - x + 1;
        const cell = document.createElement('div');
        cell.className = 'calendar-cell-day other-month';
        cell.innerHTML = `<span class="calendar-day-number">${prevDay}</span>`;
        daysGrid.appendChild(cell);
    }

    // Print current month active days
    const today = new Date();
    for (let day = 1; day <= lastDayDate; day++) {
        const cell = document.createElement('div');
        cell.className = 'calendar-cell-day';
        
        const isToday = today.getDate() === day && today.getMonth() === currentCalMonth && today.getFullYear() === currentCalYear;
        if (isToday) cell.classList.add('today');

        cell.innerHTML = `<span class="calendar-day-number">${day}</span>`;

        // Check if any job matches this date for interview or deadline
        const dateStr = `${currentCalYear}-${String(currentCalMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        trackerJobs.forEach(job => {
            if (job.interviewDate === dateStr) {
                const event = document.createElement('div');
                event.className = 'calendar-event-tag event-interview';
                event.innerHTML = `<i class="fa-solid fa-video"></i> ${escapeHtml(job.company)} Prep`;
                event.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openJobDetailModal(job.id);
                });
                cell.appendChild(event);
            }
            if (job.deadline === dateStr) {
                const event = document.createElement('div');
                event.className = 'calendar-event-tag event-deadline';
                event.innerHTML = `<i class="fa-solid fa-bell"></i> ${escapeHtml(job.company)} Deadline`;
                event.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openJobDetailModal(job.id);
                });
                cell.appendChild(event);
            }
        });

        daysGrid.appendChild(cell);
    }

    // Fill remaining cells to make 42 grids
    const totalCells = daysGrid.children.length;
    const remaining = 42 - totalCells;
    for (let i = 1; i <= remaining; i++) {
        const cell = document.createElement('div');
        cell.className = 'calendar-cell-day other-month';
        cell.innerHTML = `<span class="calendar-day-number">${i}</span>`;
        daysGrid.appendChild(cell);
    }
}

function prevCalendarMonth() {
    currentCalMonth--;
    if (currentCalMonth < 0) {
        currentCalMonth = 11;
        currentCalYear--;
    }
    renderTrackerCalendarView();
}

function nextCalendarMonth() {
    currentCalMonth++;
    if (currentCalMonth > 11) {
        currentCalMonth = 0;
        currentCalYear++;
    }
    renderTrackerCalendarView();
}

// ==========================================
// ANALYTICS SYSTEM
// ==========================================

function renderTrackerAnalyticsView() {
    const totalApps = trackerJobs.length;
    const activeApps = trackerJobs.filter(j => j.status !== 'archived').length;
    const interviews = trackerJobs.filter(j => j.status === 'interviewing').length;
    const offers = trackerJobs.filter(j => j.status === 'offered').length;
    const rejections = trackerJobs.filter(j => j.status === 'archived' && j.notes.toLowerCase().includes("reject")).length;

    // Success rates
    const successRate = totalApps > 0 ? Math.round((offers / totalApps) * 100) : 0;
    const responseRate = totalApps > 0 ? Math.round(((interviews + offers + rejections) / totalApps) * 100) : 0;

    document.getElementById('stat-total-apps').textContent = totalApps;
    document.getElementById('stat-active-apps').textContent = activeApps;
    document.getElementById('stat-interviews-sched').textContent = interviews;
    document.getElementById('stat-offers-rec').textContent = offers;
    document.getElementById('stat-success-rate').textContent = `${successRate}%`;
    document.getElementById('stat-response-rate').textContent = `${responseRate}%`;

    // Render lists of categories
    const companyList = document.getElementById('analytics-company-breakdown');
    const rolesList = document.getElementById('analytics-role-breakdown');

    if (companyList) {
        companyList.innerHTML = '';
        const counts = {};
        trackerJobs.forEach(j => { counts[j.company] = (counts[j.company] || 0) + 1; });
        Object.keys(counts).forEach(c => {
            const div = document.createElement('div');
            div.style.display = 'flex';
            div.style.justifyContent = 'space-between';
            div.style.fontSize = '0.8rem';
            div.style.borderBottom = '1px solid var(--border-color)';
            div.style.paddingBottom = '0.35rem';
            div.innerHTML = `<span><strong>${escapeHtml(c)}</strong></span> <span>${counts[c]} Applications</span>`;
            companyList.appendChild(div);
        });
    }

    if (rolesList) {
        rolesList.innerHTML = '';
        const counts = {};
        trackerJobs.forEach(j => { counts[j.title] = (counts[j.title] || 0) + 1; });
        Object.keys(counts).forEach(r => {
            const div = document.createElement('div');
            div.style.display = 'flex';
            div.style.justifyContent = 'space-between';
            div.style.fontSize = '0.8rem';
            div.style.borderBottom = '1px solid var(--border-color)';
            div.style.paddingBottom = '0.35rem';
            div.innerHTML = `<span><strong>${escapeHtml(r)}</strong></span> <span>${counts[r]} Roles</span>`;
            rolesList.appendChild(div);
        });
    }
}

// ==========================================
// ADD APPLICATION MODAL
// ==========================================

function openAddApplicationModal() {
    const modal = document.getElementById('tracker-add-job-modal');
    if (modal) modal.style.display = 'flex';
}

function closeAddApplicationModal() {
    const modal = document.getElementById('tracker-add-job-modal');
    if (modal) modal.style.display = 'none';
}

function saveNewJobApplication() {
    const company = document.getElementById('form-company').value.trim();
    const title = document.getElementById('form-title').value.trim();
    const location = document.getElementById('form-location').value.trim();
    const empType = document.getElementById('form-emp-type').value;
    const date = document.getElementById('form-date').value || new Date().toISOString().split('T')[0];
    const source = document.getElementById('form-source').value.trim() || "Careers Site";
    const recruiter = document.getElementById('form-recruiter').value.trim();
    const salary = document.getElementById('form-salary').value.trim();
    const resume = document.getElementById('form-resume').value.trim() || "Active Resume Builder Profile";
    const priority = document.getElementById('form-priority').value;
    const notes = document.getElementById('form-notes').value.trim();
    const deadline = document.getElementById('form-deadline').value;
    const interview = document.getElementById('form-interview-date').value;
    const jd = document.getElementById('form-description').value.trim();

    if (!company || !title) {
        alert('Company Name and Job Title are required.');
        return;
    }

    const newJob = {
        id: `job-${Date.now()}`,
        company,
        title,
        location: location || "Remote",
        empType,
        date,
        description: jd,
        source,
        recruiter,
        salary,
        resumeUsed: resume,
        coverLetter: "No",
        status: "applied",
        priority,
        notes,
        deadline,
        interviewDate: interview,
        timeline: [
            { text: "Application record created.", date: new Date().toISOString().split('T')[0] }
        ]
    };

    trackerJobs.push(newJob);
    localStorage.setItem('tracker_jobs', JSON.stringify(trackerJobs));

    closeAddApplicationModal();
    renderTrackerView();

    // Reset inputs
    document.getElementById('form-company').value = '';
    document.getElementById('form-title').value = '';
    document.getElementById('form-location').value = '';
    document.getElementById('form-recruiter').value = '';
    document.getElementById('form-salary').value = '';
    document.getElementById('form-notes').value = '';
    document.getElementById('form-description').value = '';
}

// ==========================================
// DETAILED MODAL VIEWS & AI INSIGHTS
// ==========================================

function openJobDetailModal(jobId) {
    const job = trackerJobs.find(j => j.id === jobId);
    if (!job) return;

    activeDetailJobId = jobId;
    activeModalDetailTab = "details";

    const modal = document.getElementById('tracker-detail-job-modal');
    if (!modal) return;

    modal.style.display = 'flex';
    
    // Set Header
    document.getElementById('detail-modal-title').textContent = `${job.company} - ${job.title}`;

    // Select tab
    switchModalDetailTab("details");
}

function closeJobDetailModal() {
    document.getElementById('tracker-detail-job-modal').style.display = 'none';
    activeDetailJobId = null;
}

function switchModalDetailTab(tabName) {
    activeModalDetailTab = tabName;
    document.querySelectorAll('.tracker-modal-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(`btn-modal-tab-${tabName}`).classList.add('active');

    // Hide panels
    document.getElementById('modal-tab-panel-details').style.display = 'none';
    document.getElementById('modal-tab-panel-ai').style.display = 'none';
    document.getElementById('modal-tab-panel-history').style.display = 'none';

    // Show active
    document.getElementById(`modal-tab-panel-${tabName}`).style.display = 'block';

    const job = trackerJobs.find(j => j.id === activeDetailJobId);
    if (!job) return;

    if (tabName === 'details') {
        // Load details form inputs
        document.getElementById('edit-company').value = job.company;
        document.getElementById('edit-title').value = job.title;
        document.getElementById('edit-location').value = job.location;
        document.getElementById('edit-salary').value = job.salary;
        document.getElementById('edit-recruiter').value = job.recruiter;
        document.getElementById('edit-priority').value = job.priority;
        document.getElementById('edit-deadline').value = job.deadline || '';
        document.getElementById('edit-interview').value = job.interviewDate || '';
        document.getElementById('edit-notes').value = job.notes;
    } 
    else if (tabName === 'ai') {
        // Calculate dynamic health scores and AI tips
        generateTrackerAIInsights(job);
    } 
    else if (tabName === 'history') {
        // Load timeline logs
        const timelineFeed = document.getElementById('detail-activity-timeline');
        timelineFeed.innerHTML = '';
        job.timeline.forEach(event => {
            const li = document.createElement('div');
            li.className = 'activity-timeline-item active';
            li.innerHTML = `
                <div class="activity-timeline-dot"></div>
                <div style="font-weight:600; color:var(--text-primary);">${escapeHtml(event.text)}</div>
                <div class="activity-time-stamp">${event.date}</div>
            `;
            timelineFeed.appendChild(li);
        });
    }
}

function saveEditedJobDetails() {
    const job = trackerJobs.find(j => j.id === activeDetailJobId);
    if (!job) return;

    job.company = document.getElementById('edit-company').value.trim();
    job.title = document.getElementById('edit-title').value.trim();
    job.location = document.getElementById('edit-location').value.trim();
    job.salary = document.getElementById('edit-salary').value.trim();
    job.recruiter = document.getElementById('edit-recruiter').value.trim();
    job.priority = document.getElementById('edit-priority').value;
    job.deadline = document.getElementById('edit-deadline').value;
    
    const prevInterview = job.interviewDate;
    job.interviewDate = document.getElementById('edit-interview').value;
    job.notes = document.getElementById('edit-notes').value.trim();

    // If interview date was scheduled
    if (job.interviewDate && job.interviewDate !== prevInterview) {
        job.timeline.push({
            text: `Interview round scheduled for date: ${job.interviewDate}.`,
            date: new Date().toISOString().split('T')[0]
        });
    }

    localStorage.setItem('tracker_jobs', JSON.stringify(trackerJobs));
    closeJobDetailModal();
    renderTrackerView();
}

function deleteJobApplication() {
    if (confirm('Are you sure you want to delete this job application record?')) {
        trackerJobs = trackerJobs.filter(j => j.id !== activeDetailJobId);
        localStorage.setItem('tracker_jobs', JSON.stringify(trackerJobs));
        closeJobDetailModal();
        renderTrackerView();
    }
}

// AI Preparation Insights Generator
function generateTrackerAIInsights(job) {
    const healthVal = document.getElementById('ai-health-score-val');
    const healthBar = document.getElementById('ai-health-score-bar');
    
    // Simple health logic
    let score = 50;
    if (job.priority === 'high') score += 15;
    if (job.resumeUsed && job.resumeUsed.includes("v2")) score += 15;
    if (job.notes && job.notes.length > 30) score += 10;
    if (job.timeline.length > 2) score += 10;
    
    healthVal.textContent = `${score}% Health Score`;
    healthBar.style.width = `${score}%`;

    // Follow-up reminder
    const followUpTemplate = document.getElementById('ai-followup-template');
    followUpTemplate.innerHTML = `
        <strong>Suggested Recruiter Message:</strong>
        <pre style="background: var(--bg-tertiary); padding: 0.65rem; border-radius: var(--radius-sm); font-size: 0.75rem; white-space: pre-wrap; font-family: var(--font-main); color: var(--text-secondary); margin-top: 0.35rem; line-height:1.4;">
Hi ${job.recruiter.split(' ')[0] || 'Team'},

Hope you're doing well. I'm writing to check on the status of my application for the ${job.title} role at ${job.company}. I'm very excited about the opportunity and would love to hear if there are any updates.

Thanks,
John Doe</pre>
    `;

    // Custom prep tips
    const prepContainer = document.getElementById('ai-prep-tips-list');
    prepContainer.innerHTML = '';

    const tips = [
        `Research recent news and engineering articles published by ${job.company}.`,
        `Practice technical coding questions on arrays and system scale architectures tailored to a ${job.title} role.`,
        `Draft 2 customized questions to ask the interviewer regarding ${job.company}'s engineering culture.`
    ];

    tips.forEach(tip => {
        const li = document.createElement('li');
        li.style.fontSize = '0.75rem';
        li.style.color = 'var(--text-secondary)';
        li.style.marginBottom = '0.35rem';
        li.innerHTML = `<i class="fa-solid fa-lightbulb" style="color:var(--warning); margin-right:0.35rem;"></i> ${tip}`;
        prepContainer.appendChild(li);
    });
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
