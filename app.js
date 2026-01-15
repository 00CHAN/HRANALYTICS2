// Main Application Logic - Routing and Core Functions

let currentUser = null;
let currentRole = null;
let currentPage = 'dashboard';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Logout handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
        });
    }

    // Chatbot handlers
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');

    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            document.getElementById('chatbotModal').classList.add('show');
        });
    }

    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            document.getElementById('chatbotModal').classList.remove('show');
        });
    }

    if (chatbotSend && chatbotInput) {
        chatbotSend.addEventListener('click', () => handleChatbotSend());
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChatbotSend();
        });
    }

    // Chatbot suggestion buttons
    const suggestionButtons = document.querySelectorAll('.suggestion-btn');
    suggestionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.dataset.query;
            document.getElementById('chatbotInput').value = query;
            handleChatbotSend();
        });
    });
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('roleSelect').value;

    // Simple authentication
    const user = dummyData.users.find(u => 
        u.username === username && u.password === password && u.role === role
    );

    if (user) {
        currentUser = user;
        currentRole = role;
        showApp();
        generateMenu();
        navigateTo('dashboard');
    } else {
        alert('Invalid credentials. Please check username, password, and role.');
    }
}

function handleLogout() {
    currentUser = null;
    currentRole = null;
    document.getElementById('app').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('loginForm').reset();
}

function showApp() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('currentUser').textContent = currentUser.name;
    document.getElementById('currentRole').textContent = currentRole;
}

function generateMenu() {
    const sidebarNav = document.getElementById('sidebarNav');
    sidebarNav.innerHTML = '';

    const menus = getMenuForRole(currentRole);
    
    menus.forEach(menu => {
        if (menu.submenus) {
            const menuItem = createMenuItem(menu, true);
            sidebarNav.appendChild(menuItem);
            
            const submenu = document.createElement('div');
            submenu.className = 'nav-submenu';
            submenu.id = `submenu-${menu.id}`;
            
            menu.submenus.forEach(submenuItem => {
                const subItem = createMenuItem(submenuItem, false);
                submenu.appendChild(subItem);
            });
            
            sidebarNav.appendChild(submenu);
        } else {
            const menuItem = createMenuItem(menu, false);
            sidebarNav.appendChild(menuItem);
        }
    });
}

function createMenuItem(item, hasSubmenu) {
    const navItem = document.createElement('div');
    navItem.className = 'nav-item';
    navItem.dataset.page = item.page;
    navItem.innerHTML = `<i class="${item.icon}"></i><span>${item.label}</span>`;
    
    if (hasSubmenu) {
        navItem.addEventListener('click', () => {
            const submenu = document.getElementById(`submenu-${item.id}`);
            submenu.classList.toggle('open');
        });
    } else {
        navItem.addEventListener('click', () => {
            navigateTo(item.page);
            document.querySelectorAll('.nav-item').forEach(ni => ni.classList.remove('active'));
            navItem.classList.add('active');
        });
    }
    
    return navItem;
}

function getMenuForRole(role) {
    const menuMap = {
        admin: [
            { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home', page: 'dashboard' },
            { id: 'users', label: 'User Management', icon: 'fas fa-users', page: 'user-management', 
              submenus: [
                { label: 'Add User', icon: 'fas fa-user-plus', page: 'add-user' },
                { label: 'Edit User', icon: 'fas fa-user-edit', page: 'edit-user' },
                { label: 'User Roles', icon: 'fas fa-user-shield', page: 'user-roles' }
              ]},
            { id: 'settings', label: 'System Settings', icon: 'fas fa-cog', page: 'system-settings' },
            { id: 'database', label: 'Database Management', icon: 'fas fa-database', page: 'database-management' },
            { id: 'audit', label: 'Audit Logs', icon: 'fas fa-clipboard-list', page: 'audit-logs' },
            { id: 'monitoring', label: 'Monitoring Tools', icon: 'fas fa-chart-line', page: 'monitoring' }
        ],
        hr: [
            { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home', page: 'dashboard' },
            { id: 'data-ingestion', label: 'Data Ingestion', icon: 'fas fa-database', page: 'data-ingestion' },
            { id: 'employees', label: 'Employee Records', icon: 'fas fa-user-tie', page: 'employee-records',
              submenus: [
                { label: 'Add Employee', icon: 'fas fa-user-plus', page: 'add-employee' },
                { label: 'Edit Employee', icon: 'fas fa-user-edit', page: 'edit-employee' },
                { label: 'Search Employee', icon: 'fas fa-search', page: 'search-employee' }
              ]},
            { id: 'validation', label: 'Document Validation', icon: 'fas fa-file-check', page: 'document-validation' },
            { id: 'eligibility', label: 'Eligibility Checker', icon: 'fas fa-check-circle', page: 'eligibility-checker' },
            { id: 'evaluation', label: 'Evaluation Engine', icon: 'fas fa-calculator', page: 'evaluation-engine' },
            { id: 'anomaly', label: 'Anomaly Detection', icon: 'fas fa-exclamation-triangle', page: 'anomaly-detection' },
            { id: 'query', label: 'Query & Summarization', icon: 'fas fa-search', page: 'query-tool' },
            { id: 'reports', label: 'Reports', icon: 'fas fa-file-alt', page: 'reports',
              submenus: [
                { label: 'Generate Reports', icon: 'fas fa-file-export', page: 'generate-reports' },
                { label: 'View Reports', icon: 'fas fa-list', page: 'view-reports' }
              ]},
            { id: 'feedback', label: 'RAG Feedback Loop', icon: 'fas fa-comments', page: 'feedback' }
        ],
        faculty: [
            { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home', page: 'dashboard' },
            { id: 'profile', label: 'Profile Management', icon: 'fas fa-user', page: 'profile-management' },
            { id: 'upload', label: 'Document Upload', icon: 'fas fa-upload', page: 'document-upload' },
            { id: 'results', label: 'Evaluation Results', icon: 'fas fa-chart-bar', page: 'evaluation-results' },
            { id: 'what-if', label: 'What-If Analysis', icon: 'fas fa-calculator', page: 'what-if-analysis' },
            { id: 'appeals', label: 'Appeals / Requests', icon: 'fas fa-comment-dots', page: 'appeals' }
        ],
        capp: [
            { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home', page: 'dashboard' },
            { id: 'candidates', label: 'Candidate Reports', icon: 'fas fa-file-alt', page: 'candidate-reports' },
            { id: 'compliance', label: 'Compliance Check', icon: 'fas fa-check-double', page: 'compliance-check' },
            { id: 'deliberation', label: 'Deliberation Notes', icon: 'fas fa-sticky-note', page: 'deliberation-notes' },
            { id: 'recommendation', label: 'Final Recommendation', icon: 'fas fa-gavel', page: 'final-recommendation' }
        ]
    };

    return menuMap[role] || [];
}

function navigateTo(page) {
    currentPage = page;
    const pageTitle = getPageTitle(page);
    document.getElementById('pageTitle').textContent = pageTitle;
    
    const contentArea = document.getElementById('contentArea');
    
    // Load page content based on role
    if (currentRole === 'admin') {
        contentArea.innerHTML = AdminPages[page] ? AdminPages[page]() : '<p>Page not found</p>';
    } else if (currentRole === 'hr') {
        contentArea.innerHTML = HRPages[page] ? HRPages[page]() : '<p>Page not found</p>';
    } else if (currentRole === 'faculty') {
        contentArea.innerHTML = FacultyPages[page] ? FacultyPages[page]() : '<p>Page not found</p>';
    } else if (currentRole === 'capp') {
        contentArea.innerHTML = CAPPPages[page] ? CAPPPages[page]() : '<p>Page not found</p>';
    }
    
    // Attach event listeners after content load
    attachEventListeners();
}

function getPageTitle(page) {
    const titles = {
        'dashboard': 'Dashboard',
        'user-management': 'User Management',
        'add-user': 'Add User',
        'edit-user': 'Edit User',
        'user-roles': 'User Roles & Permissions',
        'system-settings': 'System Settings',
        'database-management': 'Database Management',
        'audit-logs': 'Audit Logs',
        'monitoring': 'Monitoring Tools',
        'employee-records': 'Employee Records',
        'add-employee': 'Add Employee',
        'edit-employee': 'Edit Employee',
        'search-employee': 'Search Employee',
        'document-validation': 'Document Validation',
        'eligibility-checker': 'Eligibility Checker',
        'evaluation-engine': 'Evaluation Engine',
        'reports': 'Reports',
        'generate-reports': 'Generate Reports',
        'view-reports': 'View Reports',
        'feedback': 'RAG Feedback Loop',
        'data-ingestion': 'Multi-Source Data Ingestion',
        'query-tool': 'Query & Summarization Tool',
        'anomaly-detection': 'Anomaly Detection Alerts',
        'what-if-analysis': 'What-If Scenario Analysis',
        'trend-analysis': 'Trend Identification',
        'profile-management': 'Profile Management',
        'document-upload': 'Document Upload',
        'evaluation-results': 'Evaluation Results',
        'appeals': 'Appeals / Requests',
        'candidate-reports': 'Candidate Reports',
        'compliance-check': 'Compliance Check',
        'deliberation-notes': 'Deliberation Notes',
        'final-recommendation': 'Final Recommendation'
    };
    return titles[page] || 'Page';
}

function attachEventListeners() {
    // Attach form submit handlers
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmit(form);
        });
    });

    // Attach button click handlers
    const actionButtons = document.querySelectorAll('[data-action]');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = btn.dataset.action;
            handleAction(action, btn);
        });
    });
}

function handleFormSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    console.log('Form submitted:', data);
    alert('Form submitted successfully! (This is a demo)');
    form.reset();
}

function handleAction(action, element) {
    console.log('Action:', action);
    // Handle various actions like edit, delete, view, etc.
}

function handleChatbotSend() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    if (!message) return;

    // Add user message
    addChatMessage(message, 'user');
    input.value = '';

    // Simulate bot response
    setTimeout(() => {
        const response = getChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function addChatMessage(message, type) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    
    const icon = type === 'user' ? 'fas fa-user' : 'fas fa-robot';
    
    // Format message with markdown-like formatting
    let formattedMessage = message
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>')
        .replace(/•/g, '•');
    
    messageDiv.innerHTML = `
        <i class="${icon}"></i>
        <div class="message-content">
            <div>${formattedMessage}</div>
            ${type === 'bot' && message.includes('Source') ? `
                <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.2); font-size: 11px; opacity: 0.8;">
                    <i class="fas fa-link"></i> XAI Source Attribution Enabled
                </div>
            ` : ''}
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// What-if Analysis Function
function performWhatIfAnalysis(employeeId, changes) {
    const emp = dummyData.employees.find(e => e.employeeId === employeeId);
    const app = dummyData.applications.find(a => a.employeeId === employeeId);
    if (!emp || !app) return null;

    let newScore = app.isrpScore;
    const results = {
        original: { ...app.categoryScores, total: app.isrpScore },
        projected: { ...app.categoryScores, total: app.isrpScore },
        changes: []
    };

    if (changes.terRating) {
        const terImprovement = changes.terRating === 'Outstanding' ? 3 : changes.terRating === 'Very Satisfactory' ? 2 : 1;
        results.projected.teaching += terImprovement;
        results.changes.push(`TER improvement: +${terImprovement} points in Teaching`);
    }

    if (changes.researchPapers) {
        const researchGain = changes.researchPapers * 5;
        results.projected.research += researchGain;
        results.changes.push(`Additional research papers: +${researchGain} points in Research`);
    }

    // Recalculate weighted total
    const weights = dummyData.systemSettings.isrpWeights;
    results.projected.total = 
        (results.projected.teaching * weights.teaching) +
        (results.projected.research * weights.research) +
        (results.projected.extension * weights.extension) +
        (results.projected.production * weights.production);

    results.projected.total = Math.min(results.projected.total, dummyData.systemSettings.thresholds.maxScore);
    results.eligibilityChange = results.projected.total >= dummyData.systemSettings.thresholds.minScore ? 'Eligible' : 'Ineligible';

    return results;
}

// Trend Identification Function
function identifyTrends() {
    return {
        teaching: { trend: 'Increasing', change: '+5%', insight: 'Faculty are improving teaching methods' },
        research: { trend: 'Stable', change: '0%', insight: 'Consistent research output maintained' },
        extension: { trend: 'Decreasing', change: '-3%', insight: 'Need to encourage more extension activities' },
        trainingGaps: { trend: 'Identified', insight: 'Gap in faculty training programs detected' }
    };
}

function getChatbotResponse(query) {
    const lowerQuery = query.toLowerCase();
    let response = '';
    let xaiExplanation = '';
    let sourceAttribution = '';

    // XAI - Explainable AI responses with source attribution
    if (lowerQuery.includes('why') && (lowerQuery.includes('ineligible') || lowerQuery.includes('not eligible'))) {
        const emp = lowerQuery.includes('reyes') ? dummyData.employees.find(e => e.surname === 'Reyes') : dummyData.employees[2];
        const app = dummyData.applications.find(a => a.employeeId === emp?.employeeId);
        
        response = `**XAI Explanation for ${emp?.firstName} ${emp?.surname}:**\n\n`;
        response += `**ISRP Rule Violation:** ${app?.reason || 'Insufficient years in service'}\n\n`;
        response += `**Detailed Breakdown:**\n`;
        response += `- Current Years in Service: ${emp?.yearsInService} years\n`;
        response += `- Required for ${app?.targetRank}: ${dummyData.systemSettings.rankRequirements[app?.targetRank]?.minYears || 7} years\n`;
        response += `- ISRP Score: ${app?.isrpScore} (Threshold: ${dummyData.systemSettings.thresholds.minScore})\n\n`;
        response += `**Source Attribution:** ISRP 2005 Table of Weights, Section 3.2 - Rank Requirements`;
        xaiExplanation = response;
        sourceAttribution = 'ISRP 2005 Table of Weights, Section 3.2';
    } else if (lowerQuery.includes('missing') || lowerQuery.includes('document')) {
        response = '**Missing Documents Analysis:**\n\n';
        response += 'Based on your profile and target rank requirements:\n';
        response += '1. **Research Papers** (minimum 2 required) - Missing\n';
        response += '2. **Training Certificates** - Missing\n';
        response += '3. **Service Record** - Validated ✓\n\n';
        response += '**Source:** Document validation checklist for Associate Professor I promotion.';
        xaiExplanation = response;
    } else if (lowerQuery.includes('eligible') || lowerQuery.includes('qualify')) {
        const app = dummyData.applications[0];
        response = `**Eligibility Analysis:**\n\n`;
        response += `You are **ELIGIBLE** for promotion to ${app.targetRank}.\n\n`;
        response += `**ISRP Score:** ${app.isrpScore} (Threshold: ${dummyData.systemSettings.thresholds.minScore})\n`;
        response += `**Category Breakdown:**\n`;
        response += `- Teaching: ${app.categoryScores.teaching} pts (30% weight)\n`;
        response += `- Research: ${app.categoryScores.research} pts (35% weight)\n`;
        response += `- Extension: ${app.categoryScores.extension} pts (20% weight)\n`;
        response += `- Production: ${app.categoryScores.production} pts (15% weight)\n\n`;
        response += `**Source Attribution:** ISRP 2005 Table of Weights, Automated Evaluation Engine`;
        xaiExplanation = response;
    } else if (lowerQuery.includes('top') && (lowerQuery.includes('5') || lowerQuery.includes('candidate'))) {
        response = '**Top 5 Eligible Candidates (by ISRP Score):**\n\n';
        const topCandidates = [...dummyData.applications]
            .sort((a, b) => b.isrpScore - a.isrpScore)
            .slice(0, 5);
        topCandidates.forEach((c, i) => {
            response += `${i + 1}. ${c.employeeName} - Score: ${c.isrpScore} (${c.targetRank})\n`;
        });
        response += '\n**Source:** Vector Database Query, Evaluation Engine Results';
        xaiExplanation = response;
    } else if (lowerQuery.includes('trend') || lowerQuery.includes('pattern')) {
        response = '**Institutional Trend Analysis:**\n\n';
        dummyData.trends.forEach(trend => {
            response += `**${trend.category}:** ${trend.trend} (${trend.change})\n`;
            response += `- ${trend.description}\n\n`;
        });
        response += '**Source:** LLM Analysis of Historical Data (Last 3 Cycles)';
        xaiExplanation = response;
    } else if (lowerQuery.includes('anomal') || lowerQuery.includes('system anomal')) {
        response = '**System Anomalies Detected:**\n\n';
        dummyData.anomalies.forEach(anomaly => {
            response += `**${anomaly.type}** (${anomaly.severity}): ${anomaly.description}\n`;
            response += `- Employee: ${anomaly.employeeId}\n`;
            response += `- Detected: ${anomaly.detectedDate}\n\n`;
        });
        response += '**Source:** Anomaly Detection Engine, Vector Embedding Analysis';
        xaiExplanation = response;
    } else if (lowerQuery.includes('score') || lowerQuery.includes('points')) {
        const app = dummyData.applications[0];
        response = `**ISRP Score Breakdown:**\n\n`;
        response += `**Total Score:** ${app.isrpScore} points\n\n`;
        response += `**Category Scores:**\n`;
        response += `- Teaching: ${app.categoryScores.teaching} pts (Weight: 30%)\n`;
        response += `- Research: ${app.categoryScores.research} pts (Weight: 35%)\n`;
        response += `- Extension: ${app.categoryScores.extension} pts (Weight: 20%)\n`;
        response += `- Production: ${app.categoryScores.production} pts (Weight: 15%)\n\n`;
        response += `**Source:** ISRP 2005 Table of Weights, Automated Calculation`;
        xaiExplanation = response;
    } else {
        response = 'I can help you with:\n\n';
        response += '• **XAI Explanations** - "Why was Prof. X marked ineligible?"\n';
        response += '• **Document Analysis** - "What documents am I missing?"\n';
        response += '• **Eligibility Queries** - "Am I eligible for promotion?"\n';
        response += '• **Trend Analysis** - "What are the system trends?"\n';
        response += '• **Top Candidates** - "Show top 5 eligible candidates"\n';
        response += '• **Anomaly Detection** - "Show system anomalies"\n\n';
        response += 'All responses include source attribution for transparency.';
    }

    return response;
}

