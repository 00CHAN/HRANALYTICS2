// Faculty/Employee Role Pages

const FacultyPages = {
    dashboard: () => {
        const currentEmp = dummyData.employees.find(e => e.employeeId === 'EMP001');
        const application = dummyData.applications.find(a => a.employeeId === 'EMP001');
        
        return `
            <div class="stats-grid">
                <div class="stat-card primary">
                    <div class="stat-label">Application Status</div>
                    <div class="stat-value" style="font-size: 20px;">${application ? application.status : 'No Application'}</div>
                    <div class="stat-change">Current status</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">ISRP Score</div>
                    <div class="stat-value">${application ? application.isrpScore : 'N/A'}</div>
                    <div class="stat-change">${application && application.eligibility === 'Eligible' ? 'Eligible' : 'Pending'}</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">Documents Uploaded</div>
                    <div class="stat-value">${dummyData.documents.filter(d => d.employeeId === 'EMP001').length}</div>
                    <div class="stat-change">Total documents</div>
                </div>
                <div class="stat-card danger">
                    <div class="stat-label">Missing Documents</div>
                    <div class="stat-value">2</div>
                    <div class="stat-change">Action required</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-bell"></i> Notifications</h3>
                </div>
                <div>
                    <div style="padding: 15px; background: #fef3c7; border-left: 4px solid var(--warning-color); margin-bottom: 10px; border-radius: 4px;">
                        <strong>Missing Documents:</strong> Please upload Research Papers (minimum 2 required)
                    </div>
                    <div style="padding: 15px; background: #dbeafe; border-left: 4px solid var(--info-color); margin-bottom: 10px; border-radius: 4px;">
                        <strong>Evaluation Update:</strong> Your application is currently under HR review
                    </div>
                    <div style="padding: 15px; background: #d1fae5; border-left: 4px solid var(--secondary-color); border-radius: 4px;">
                        <strong>Eligibility Status:</strong> You are eligible for promotion to Associate Professor I
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-file-alt"></i> Recent Documents</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Document Type</th>
                                <th>Filename</th>
                                <th>Upload Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.documents.filter(d => d.employeeId === 'EMP001').map(doc => `
                                <tr>
                                    <td>${doc.type}</td>
                                    <td>${doc.filename}</td>
                                    <td>${doc.uploadDate}</td>
                                    <td><span class="badge-tag ${doc.status === 'Validated' ? 'badge-success' : 'badge-warning'}">${doc.status}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    'profile-management': () => {
        const emp = dummyData.employees.find(e => e.employeeId === 'EMP001');
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user"></i> Profile Management</h3>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-id-card"></i> Employee ID</label>
                            <input type="text" value="${emp.employeeId}" readonly style="background: #f1f5f9;">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Surname</label>
                            <input type="text" name="surname" value="${emp.surname}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> First Name</label>
                            <input type="text" name="firstName" value="${emp.firstName}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Middle Initial</label>
                            <input type="text" name="middleInitial" value="${emp.middleInitial}" maxlength="1">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-envelope"></i> Email</label>
                            <input type="email" name="email" value="r.smith@university.edu" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-phone"></i> Contact Number</label>
                            <input type="tel" name="contact" value="09123456789">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Department</label>
                            <input type="text" name="department" value="${emp.department}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-briefcase"></i> Rank / Position</label>
                            <input type="text" name="position" value="${emp.position}" readonly style="background: #f1f5f9;">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-toggle-on"></i> Employment Status</label>
                            <input type="text" name="employmentStatus" value="${emp.employmentStatus}" readonly style="background: #f1f5f9;">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-chalkboard-teacher"></i> Teaching Load (Units)</label>
                            <input type="number" name="teachingLoad" value="${emp.teachingLoad}" min="0" required>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Update Profile
                        </button>
                    </div>
                </form>
            </div>
        `;
    },

    'document-upload': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-upload"></i> Document Upload</h3>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-file"></i> Document Type</label>
                            <select name="documentType" required>
                                <option value="">Select Document Type</option>
                                <option value="Diploma">Diploma</option>
                                <option value="TER">TER (Teaching Effectiveness Rating)</option>
                                <option value="Research Paper">Research Paper</option>
                                <option value="Certificate">Training Certificate</option>
                                <option value="Service Record">Service Record</option>
                                <option value="PDS">Personal Data Sheet</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-file-upload"></i> Upload File</label>
                            <input type="file" name="documentFile" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" required>
                            <small style="color: var(--text-secondary);">Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)</small>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-upload"></i> Upload Document
                        </button>
                    </div>
                </form>
            </div>

            <div class="card" style="margin-top: 20px;">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-list"></i> Uploaded Documents</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Document Type</th>
                                <th>Filename</th>
                                <th>Upload Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.documents.filter(d => d.employeeId === 'EMP001').map(doc => `
                                <tr>
                                    <td>${doc.type}</td>
                                    <td>${doc.filename}</td>
                                    <td>${doc.uploadDate}</td>
                                    <td><span class="badge-tag ${doc.status === 'Validated' ? 'badge-success' : 'badge-warning'}">${doc.status}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-primary">
                                            <i class="fas fa-eye"></i> View
                                        </button>
                                        <button class="btn btn-sm btn-danger">
                                            <i class="fas fa-trash"></i> Delete
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    'what-if-analysis': () => {
        const application = dummyData.applications.find(a => a.employeeId === 'EMP001');
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-calculator"></i> What-If Scenario Analysis</h3>
                </div>
                <div class="card" style="background: #f8fafc; margin-bottom: 20px;">
                    <h4><i class="fas fa-info-circle"></i> Simulate Promotion Eligibility</h4>
                    <p style="margin-top: 10px;">Use this tool to simulate how changes (like a better TER score or additional research papers) would affect your promotion eligibility. This helps you understand what improvements are needed.</p>
                </div>
                ${application ? `
                    <div class="card">
                        <h4>Current Status</h4>
                        <div class="stats-grid" style="margin-top: 15px;">
                            <div class="stat-card primary">
                                <div class="stat-label">Current ISRP Score</div>
                                <div class="stat-value">${application.isrpScore}</div>
                                <div class="stat-change">${application.eligibility}</div>
                            </div>
                            <div class="stat-card ${application.isrpScore >= dummyData.systemSettings.thresholds.minScore ? 'success' : 'danger'}">
                                <div class="stat-label">Eligibility Status</div>
                                <div class="stat-value" style="font-size: 20px;">${application.eligibility}</div>
                                <div class="stat-change">Threshold: ${dummyData.systemSettings.thresholds.minScore}</div>
                            </div>
                        </div>
                    </div>

                    <div class="card" style="margin-top: 20px;">
                        <h4><i class="fas fa-sliders-h"></i> Scenario Parameters</h4>
                        <form id="whatIfForm">
                            <div class="form-row">
                                <div class="form-group">
                                    <label><i class="fas fa-star"></i> TER Rating Improvement</label>
                                    <select name="terRating" style="width: 100%; padding: 12px;">
                                        <option value="">No change</option>
                                        <option value="Very Satisfactory">Improve to Very Satisfactory</option>
                                        <option value="Outstanding">Improve to Outstanding</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label><i class="fas fa-file-alt"></i> Additional Research Papers</label>
                                    <input type="number" name="researchPapers" min="0" max="10" value="0" style="width: 100%; padding: 12px;">
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label><i class="fas fa-users"></i> Additional Extension Activities</label>
                                    <input type="number" name="extensionActivities" min="0" max="5" value="0" style="width: 100%; padding: 12px;">
                                </div>
                                <div class="form-group">
                                    <label><i class="fas fa-briefcase"></i> Additional Production Works</label>
                                    <input type="number" name="productionWorks" min="0" max="5" value="0" style="width: 100%; padding: 12px;">
                                </div>
                            </div>
                            <div class="form-actions">
                                <button type="button" class="btn btn-primary" onclick="runWhatIfAnalysis()">
                                    <i class="fas fa-play"></i> Run Analysis
                                </button>
                                <button type="reset" class="btn btn-secondary">
                                    <i class="fas fa-redo"></i> Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div id="whatIfResults" class="card" style="margin-top: 20px; display: none;">
                        <div class="card-header">
                            <h3 class="card-title"><i class="fas fa-chart-line"></i> Projected Results</h3>
                        </div>
                        <div id="whatIfContent"></div>
                    </div>
                ` : `
                    <div class="empty-state">
                        <i class="fas fa-calculator"></i>
                        <h3>No Application Found</h3>
                        <p>Please submit an application first to use the What-If Analysis tool.</p>
                    </div>
                `}
            </div>
            <script>
                function runWhatIfAnalysis() {
                    const form = document.getElementById('whatIfForm');
                    const formData = new FormData(form);
                    const changes = {
                        terRating: formData.get('terRating'),
                        researchPapers: parseInt(formData.get('researchPapers')) || 0,
                        extensionActivities: parseInt(formData.get('extensionActivities')) || 0,
                        productionWorks: parseInt(formData.get('productionWorks')) || 0
                    };
                    
                    const results = performWhatIfAnalysis('EMP001', changes);
                    if (results) {
                        const resultsDiv = document.getElementById('whatIfResults');
                        const contentDiv = document.getElementById('whatIfContent');
                        resultsDiv.style.display = 'block';
                        
                        contentDiv.innerHTML = \`
                            <div class="stats-grid">
                                <div class="stat-card primary">
                                    <div class="stat-label">Original Score</div>
                                    <div class="stat-value">\${results.original.total}</div>
                                    <div class="stat-change">Current</div>
                                </div>
                                <div class="stat-card success">
                                    <div class="stat-label">Projected Score</div>
                                    <div class="stat-value">\${results.projected.total.toFixed(1)}</div>
                                    <div class="stat-change">After changes</div>
                                </div>
                                <div class="stat-card \${results.projected.total >= ${dummyData.systemSettings.thresholds.minScore} ? 'success' : 'danger'}">
                                    <div class="stat-label">New Eligibility</div>
                                    <div class="stat-value" style="font-size: 20px;">\${results.eligibilityChange}</div>
                                    <div class="stat-change">\${results.projected.total >= ${dummyData.systemSettings.thresholds.minScore} ? 'Eligible' : 'Ineligible'}</div>
                                </div>
                                <div class="stat-card info">
                                    <div class="stat-label">Score Change</div>
                                    <div class="stat-value">+\${(results.projected.total - results.original.total).toFixed(1)}</div>
                                    <div class="stat-change">Improvement</div>
                                </div>
                            </div>
                            <div style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 8px;">
                                <h5>Applied Changes:</h5>
                                <ul>
                                    \${results.changes.map(c => '<li>' + c + '</li>').join('')}
                                </ul>
                            </div>
                        \`;
                    }
                }
            </script>
        `;
    },

    'evaluation-results': () => {
        const application = dummyData.applications.find(a => a.employeeId === 'EMP001');
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-chart-bar"></i> Evaluation Results</h3>
                </div>
                ${application ? `
                    <div class="card" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; margin-bottom: 20px;">
                        <h2 style="margin-bottom: 10px;">Total ISRP Score</h2>
                        <div style="font-size: 48px; font-weight: bold; margin-bottom: 10px;">${application.isrpScore}</div>
                        <div style="font-size: 18px;">
                            <span class="badge-tag" style="background: rgba(255,255,255,0.3); color: white;">${application.eligibility}</span>
                        </div>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-card primary">
                            <div class="stat-label">Teaching</div>
                            <div class="stat-value">${application.categoryScores.teaching}</div>
                            <div class="stat-change">Weight: 30%</div>
                        </div>
                        <div class="stat-card success">
                            <div class="stat-label">Research</div>
                            <div class="stat-value">${application.categoryScores.research}</div>
                            <div class="stat-change">Weight: 35%</div>
                        </div>
                        <div class="stat-card warning">
                            <div class="stat-label">Extension</div>
                            <div class="stat-value">${application.categoryScores.extension}</div>
                            <div class="stat-change">Weight: 20%</div>
                        </div>
                        <div class="stat-card danger">
                            <div class="stat-label">Production</div>
                            <div class="stat-value">${application.categoryScores.production}</div>
                            <div class="stat-change">Weight: 15%</div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title"><i class="fas fa-info-circle"></i> Eligibility Details</h3>
                        </div>
                        <div>
                            <p><strong>Current Rank:</strong> ${application.currentRank}</p>
                            <p><strong>Target Rank:</strong> ${application.targetRank}</p>
                            <p><strong>Status:</strong> <span class="badge-tag ${application.eligibility === 'Eligible' ? 'badge-success' : 'badge-danger'}">${application.status}</span></p>
                            <p><strong>Submitted Date:</strong> ${application.submittedDate}</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title"><i class="fas fa-exclamation-triangle"></i> Missing Requirements</h3>
                        </div>
                        <div>
                            <ul style="list-style: none; padding: 0;">
                                <li style="padding: 10px; background: #fef3c7; margin-bottom: 10px; border-radius: 4px;">
                                    <i class="fas fa-times-circle" style="color: var(--warning-color);"></i> Research Papers (minimum 2 required)
                                </li>
                                <li style="padding: 10px; background: #fef3c7; margin-bottom: 10px; border-radius: 4px;">
                                    <i class="fas fa-times-circle" style="color: var(--warning-color);"></i> Training Certificates
                                </li>
                            </ul>
                        </div>
                    </div>
                ` : `
                    <div class="empty-state">
                        <i class="fas fa-file-alt"></i>
                        <h3>No Evaluation Results</h3>
                        <p>You haven't submitted an application yet. Please upload your documents first.</p>
                    </div>
                `}
            </div>
        `;
    },

    'appeals': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-comment-dots"></i> Appeals / Requests</h3>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-tag"></i> Request Type</label>
                            <select name="requestType" required>
                                <option value="">Select Type</option>
                                <option value="appeal">Appeal Evaluation Result</option>
                                <option value="clarification">Request Clarification</option>
                                <option value="additional">Submit Additional Documents</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-heading"></i> Subject</label>
                            <input type="text" name="subject" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-comment"></i> Message</label>
                            <textarea name="message" rows="6" required style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px;"></textarea>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-paperclip"></i> Attach Documents (Optional)</label>
                            <input type="file" name="attachments" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png">
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-paper-plane"></i> Submit Request
                        </button>
                    </div>
                </form>
            </div>

            <div class="card" style="margin-top: 20px;">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-history"></i> Previous Requests</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Subject</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2024-01-20</td>
                                <td>Appeal</td>
                                <td>Request for reconsideration of evaluation</td>
                                <td><span class="badge-tag badge-warning">Pending</span></td>
                                <td>
                                    <button class="btn btn-sm btn-primary">
                                        <i class="fas fa-eye"></i> View
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>2024-01-15</td>
                                <td>Clarification</td>
                                <td>Question about missing documents</td>
                                <td><span class="badge-tag badge-success">Resolved</span></td>
                                <td>
                                    <button class="btn btn-sm btn-primary">
                                        <i class="fas fa-eye"></i> View
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }
};



