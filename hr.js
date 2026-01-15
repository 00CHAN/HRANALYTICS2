// HR Staff Role Pages

const HRPages = {
    dashboard: () => {
        const pending = dummyData.applications.filter(a => a.status === 'Under HR Review' || a.status === 'Pending').length;
        const eligible = dummyData.applications.filter(a => a.eligibility === 'Eligible').length;
        const ineligible = dummyData.applications.filter(a => a.eligibility === 'Ineligible').length;

        return `
            <div class="stats-grid">
                <div class="stat-card warning">
                    <div class="stat-label">Pending Applications</div>
                    <div class="stat-value">${pending}</div>
                    <div class="stat-change">Awaiting review</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">Eligible Candidates</div>
                    <div class="stat-value">${eligible}</div>
                    <div class="stat-change">Ready for CAPP</div>
                </div>
                <div class="stat-card danger">
                    <div class="stat-label">Ineligible</div>
                    <div class="stat-value">${ineligible}</div>
                    <div class="stat-change">Needs attention</div>
                </div>
                <div class="stat-card primary">
                    <div class="stat-label">Total Employees</div>
                    <div class="stat-value">${dummyData.employees.length}</div>
                    <div class="stat-change">In system</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-exclamation-circle"></i> Flagged Anomalies</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Issue</th>
                                <th>Severity</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Juan C. Reyes</td>
                                <td>Insufficient years in service for target rank</td>
                                <td><span class="badge-tag badge-warning">Medium</span></td>
                                <td><button class="btn btn-sm btn-primary">Review</button></td>
                            </tr>
                            <tr>
                                <td>Robert A. Smith</td>
                                <td>Missing research document validation</td>
                                <td><span class="badge-tag badge-info">Low</span></td>
                                <td><button class="btn btn-sm btn-primary">Review</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-clock"></i> Recent Evaluations</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Current Rank</th>
                                <th>Target Rank</th>
                                <th>ISRP Score</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.applications.map(app => `
                                <tr>
                                    <td>${app.employeeName}</td>
                                    <td>${app.currentRank}</td>
                                    <td>${app.targetRank}</td>
                                    <td>${app.isrpScore}</td>
                                    <td><span class="badge-tag ${app.eligibility === 'Eligible' ? 'badge-success' : 'badge-danger'}">${app.status}</span></td>
                                    <td>${app.submittedDate}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    'employee-records': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user-tie"></i> Employee Records</h3>
                    <button class="btn btn-primary" onclick="navigateTo('add-employee')">
                        <i class="fas fa-user-plus"></i> Add Employee
                    </button>
                </div>
                <div class="search-bar">
                    <input type="text" placeholder="Search by name, ID, or department...">
                    <button class="btn btn-primary"><i class="fas fa-search"></i> Search</button>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Position</th>
                                <th>Department</th>
                                <th>Employment Status</th>
                                <th>Years in Service</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.employees.map(emp => `
                                <tr>
                                    <td>${emp.employeeId}</td>
                                    <td>${emp.firstName} ${emp.middleInitial}. ${emp.surname}</td>
                                    <td>${emp.position}</td>
                                    <td>${emp.department}</td>
                                    <td><span class="badge-tag badge-success">${emp.employmentStatus}</span></td>
                                    <td>${emp.yearsInService}</td>
                                    <td>
                                        <button class="btn btn-sm btn-primary" onclick="navigateTo('edit-employee')">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger">
                                            <i class="fas fa-trash"></i>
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

    'add-employee': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user-plus"></i> Add Employee Record</h3>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-id-card"></i> Employee ID / Faculty No.</label>
                            <input type="text" name="employeeId" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Surname</label>
                            <input type="text" name="surname" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> First Name</label>
                            <input type="text" name="firstName" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Middle Initial</label>
                            <input type="text" name="middleInitial" maxlength="1">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-birthday-cake"></i> Birthdate</label>
                            <input type="date" name="birthdate" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-venus-mars"></i> Sex</label>
                            <select name="sex" required>
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-heart"></i> Civil Status</label>
                            <select name="civilStatus" required>
                                <option value="">Select</option>
                                <option value="Single">Single</option>
                                <option value="Married">Married</option>
                                <option value="Divorced">Divorced</option>
                                <option value="Widowed">Widowed</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-briefcase"></i> Position / Rank</label>
                            <select name="position" required>
                                <option value="">Select Rank</option>
                                <option value="Instructor I">Instructor I</option>
                                <option value="Instructor II">Instructor II</option>
                                <option value="Instructor III">Instructor III</option>
                                <option value="Assistant Professor I">Assistant Professor I</option>
                                <option value="Assistant Professor II">Assistant Professor II</option>
                                <option value="Associate Professor I">Associate Professor I</option>
                                <option value="Associate Professor II">Associate Professor II</option>
                                <option value="Professor I">Professor I</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Department</label>
                            <input type="text" name="department" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-toggle-on"></i> Employment Status</label>
                            <select name="employmentStatus" required>
                                <option value="">Select</option>
                                <option value="Permanent">Permanent</option>
                                <option value="Temporary">Temporary</option>
                                <option value="Probationary">Probationary</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-calendar"></i> Date Hired</label>
                            <input type="date" name="dateHired" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-clock"></i> Years in Service</label>
                            <input type="number" name="yearsInService" min="0" required>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Save Employee
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="navigateTo('employee-records')">
                            <i class="fas fa-times"></i> Cancel
                        </button>
                    </div>
                </form>
            </div>
        `;
    },

    'edit-employee': () => {
        const emp = dummyData.employees[0];
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user-edit"></i> Edit Employee Record</h3>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-id-card"></i> Employee ID</label>
                            <input type="text" name="employeeId" value="${emp.employeeId}" readonly>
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
                            <label><i class="fas fa-birthday-cake"></i> Birthdate</label>
                            <input type="date" name="birthdate" value="${emp.birthdate}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-venus-mars"></i> Sex</label>
                            <select name="sex" required>
                                <option value="Male" ${emp.sex === 'Male' ? 'selected' : ''}>Male</option>
                                <option value="Female" ${emp.sex === 'Female' ? 'selected' : ''}>Female</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-heart"></i> Civil Status</label>
                            <select name="civilStatus" required>
                                <option value="Single" ${emp.civilStatus === 'Single' ? 'selected' : ''}>Single</option>
                                <option value="Married" ${emp.civilStatus === 'Married' ? 'selected' : ''}>Married</option>
                                <option value="Divorced" ${emp.civilStatus === 'Divorced' ? 'selected' : ''}>Divorced</option>
                                <option value="Widowed" ${emp.civilStatus === 'Widowed' ? 'selected' : ''}>Widowed</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-briefcase"></i> Position / Rank</label>
                            <input type="text" name="position" value="${emp.position}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Department</label>
                            <input type="text" name="department" value="${emp.department}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-toggle-on"></i> Employment Status</label>
                            <select name="employmentStatus" required>
                                <option value="Permanent" ${emp.employmentStatus === 'Permanent' ? 'selected' : ''}>Permanent</option>
                                <option value="Temporary" ${emp.employmentStatus === 'Temporary' ? 'selected' : ''}>Temporary</option>
                                <option value="Probationary" ${emp.employmentStatus === 'Probationary' ? 'selected' : ''}>Probationary</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-calendar"></i> Date Hired</label>
                            <input type="date" name="dateHired" value="${emp.dateHired}" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-clock"></i> Years in Service</label>
                            <input type="number" name="yearsInService" value="${emp.yearsInService}" min="0" required>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Update Employee
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="navigateTo('employee-records')">
                            <i class="fas fa-times"></i> Cancel
                        </button>
                    </div>
                </form>
            </div>
        `;
    },

    'search-employee': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-search"></i> Search Employee Record</h3>
                </div>
                <div class="search-bar">
                    <input type="text" placeholder="Search by Employee ID, Name, or Department..." style="flex: 1;">
                    <button class="btn btn-primary"><i class="fas fa-search"></i> Search</button>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Position</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.employees.map(emp => `
                                <tr>
                                    <td>${emp.employeeId}</td>
                                    <td>${emp.firstName} ${emp.middleInitial}. ${emp.surname}</td>
                                    <td>${emp.position}</td>
                                    <td>${emp.department}</td>
                                    <td><span class="badge-tag badge-success">${emp.employmentStatus}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-primary">
                                            <i class="fas fa-eye"></i> View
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

    'document-validation': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-file-check"></i> Document Validation</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Document Type</th>
                                <th>Filename</th>
                                <th>Upload Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.documents.map(doc => {
                                const emp = dummyData.employees.find(e => e.employeeId === doc.employeeId);
                                return `
                                    <tr>
                                        <td>${emp ? `${emp.firstName} ${emp.surname}` : doc.employeeId}</td>
                                        <td>${doc.type}</td>
                                        <td>${doc.filename}</td>
                                        <td>${doc.uploadDate}</td>
                                        <td><span class="badge-tag ${doc.status === 'Validated' ? 'badge-success' : 'badge-warning'}">${doc.status}</span></td>
                                        <td>
                                            <button class="btn btn-sm btn-primary">
                                                <i class="fas fa-check"></i> Validate
                                            </button>
                                            <button class="btn btn-sm btn-danger">
                                                <i class="fas fa-times"></i> Reject
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    'eligibility-checker': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-check-circle"></i> Eligibility Checker</h3>
                </div>
                <div class="form-row" style="margin-bottom: 20px;">
                    <div class="form-group">
                        <label>Select Employee</label>
                        <select style="width: 100%; padding: 12px;">
                            <option value="">Select Employee</option>
                            ${dummyData.employees.map(emp => `
                                <option value="${emp.employeeId}">${emp.firstName} ${emp.surname} - ${emp.position}</option>
                            `).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Target Rank</label>
                        <select style="width: 100%; padding: 12px;">
                            <option value="">Select Target Rank</option>
                            <option value="Assistant Professor I">Assistant Professor I</option>
                            <option value="Assistant Professor II">Assistant Professor II</option>
                            <option value="Associate Professor I">Associate Professor I</option>
                            <option value="Associate Professor II">Associate Professor II</option>
                        </select>
                    </div>
                    <div class="form-group" style="display: flex; align-items: flex-end;">
                        <button class="btn btn-primary"><i class="fas fa-search"></i> Check Eligibility</button>
                    </div>
                </div>
                <div class="card" style="background: #f8fafc;">
                    <h4>Eligibility Results</h4>
                    <div style="margin-top: 15px;">
                        <p><strong>Years in Service:</strong> <span class="badge-tag badge-success">✓ Meets requirement (9 years)</span></p>
                        <p><strong>TER Rating:</strong> <span class="badge-tag badge-success">✓ Very Satisfactory</span></p>
                        <p><strong>Teaching Load:</strong> <span class="badge-tag badge-success">✓ 18 units</span></p>
                        <p><strong>Documents:</strong> <span class="badge-tag badge-warning">⚠ Missing Research Papers</span></p>
                        <p style="margin-top: 15px;"><strong>Overall Status:</strong> <span class="badge-tag badge-warning">Conditionally Eligible</span></p>
                    </div>
                </div>
            </div>
        `;
    },

    'anomaly-detection': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-exclamation-triangle"></i> Anomaly Detection Alerts</h3>
                    <button class="btn btn-primary"><i class="fas fa-sync"></i> Run Detection</button>
                </div>
                <div class="card" style="background: #f8fafc; margin-bottom: 20px;">
                    <h4><i class="fas fa-info-circle"></i> Automated Anomaly Detection</h4>
                    <p style="margin-top: 10px;">The system automatically flags unusual scoring patterns, potential fraud, duplicate submissions, or suspicious activity in faculty applications.</p>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Anomaly Type</th>
                                <th>Description</th>
                                <th>Severity</th>
                                <th>Detected Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.anomalies.map(anomaly => `
                                <tr>
                                    <td>${anomaly.employeeId}</td>
                                    <td><strong>${anomaly.type}</strong></td>
                                    <td>${anomaly.description}</td>
                                    <td>
                                        <span class="badge-tag ${
                                            anomaly.severity === 'High' ? 'badge-danger' : 
                                            anomaly.severity === 'Medium' ? 'badge-warning' : 
                                            'badge-info'
                                        }">${anomaly.severity}</span>
                                    </td>
                                    <td>${anomaly.detectedDate}</td>
                                    <td>
                                        <button class="btn btn-sm btn-primary">
                                            <i class="fas fa-eye"></i> Investigate
                                        </button>
                                        <button class="btn btn-sm btn-success">
                                            <i class="fas fa-check"></i> Resolve
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div class="card" style="margin-top: 20px;">
                    <h4><i class="fas fa-chart-bar"></i> Anomaly Statistics</h4>
                    <div class="stats-grid" style="margin-top: 15px;">
                        <div class="stat-card danger">
                            <div class="stat-label">High Severity</div>
                            <div class="stat-value">${dummyData.anomalies.filter(a => a.severity === 'High').length}</div>
                        </div>
                        <div class="stat-card warning">
                            <div class="stat-label">Medium Severity</div>
                            <div class="stat-value">${dummyData.anomalies.filter(a => a.severity === 'Medium').length}</div>
                        </div>
                        <div class="stat-card info">
                            <div class="stat-label">Low Severity</div>
                            <div class="stat-value">${dummyData.anomalies.filter(a => a.severity === 'Low').length}</div>
                        </div>
                        <div class="stat-card primary">
                            <div class="stat-label">Total Detected</div>
                            <div class="stat-value">${dummyData.anomalies.length}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    'evaluation-engine': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-calculator"></i> Evaluation Engine</h3>
                </div>
                <div class="form-row" style="margin-bottom: 20px;">
                    <div class="form-group">
                        <label>Select Employee</label>
                        <select style="width: 100%; padding: 12px;">
                            <option value="">Select Employee</option>
                            ${dummyData.employees.map(emp => `
                                <option value="${emp.employeeId}">${emp.firstName} ${emp.surname}</option>
                            `).join('')}
                        </select>
                    </div>
                    <div class="form-group" style="display: flex; align-items: flex-end;">
                        <button class="btn btn-primary"><i class="fas fa-play"></i> Run Evaluation</button>
                    </div>
                </div>
                <div class="card" style="background: #f8fafc;">
                    <h4>Evaluation Results - Robert A. Smith</h4>
                    <div style="margin-top: 20px;">
                        <div class="stats-grid">
                            <div class="stat-card primary">
                                <div class="stat-label">Teaching</div>
                                <div class="stat-value">25.0</div>
                                <div class="stat-change">Raw: 30, Weight: 30%</div>
                            </div>
                            <div class="stat-card success">
                                <div class="stat-label">Research</div>
                                <div class="stat-value">30.0</div>
                                <div class="stat-change">Raw: 35, Weight: 35%</div>
                            </div>
                            <div class="stat-card warning">
                                <div class="stat-label">Extension</div>
                                <div class="stat-value">15.0</div>
                                <div class="stat-change">Raw: 20, Weight: 20%</div>
                            </div>
                            <div class="stat-card danger">
                                <div class="stat-label">Production</div>
                                <div class="stat-value">15.5</div>
                                <div class="stat-change">Raw: 18, Weight: 15%</div>
                            </div>
                        </div>
                        <div style="margin-top: 20px; padding: 20px; background: white; border-radius: 8px;">
                            <h4>Total ISRP Score: <span style="color: var(--primary-color); font-size: 32px;">85.5</span></h4>
                            <p><strong>Eligibility:</strong> <span class="badge-tag badge-success">Eligible</span></p>
                            <p><strong>Threshold:</strong> 75.0 (Minimum required)</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    'generate-reports': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-file-export"></i> Generate Reports</h3>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Select Employee</label>
                        <select style="width: 100%; padding: 12px;">
                            <option value="">Select Employee</option>
                            ${dummyData.employees.map(emp => `
                                <option value="${emp.employeeId}">${emp.firstName} ${emp.surname}</option>
                            `).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Report Type</label>
                        <select style="width: 100%; padding: 12px;">
                            <option value="">Select Report Type</option>
                            <option value="form2">CAPP Form 2 (Faculty Evaluation Summary)</option>
                            <option value="form3">CAPP Form 3 (Detailed Scoring Breakdown)</option>
                        </select>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn btn-primary"><i class="fas fa-file-pdf"></i> Generate PDF</button>
                    <button class="btn btn-success"><i class="fas fa-file-excel"></i> Generate Excel</button>
                </div>
            </div>
        `;
    },

    'view-reports': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-list"></i> Reports History</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Report ID</th>
                                <th>Type</th>
                                <th>Employee Name</th>
                                <th>Generated Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.reports.map(report => `
                                <tr>
                                    <td>${report.id}</td>
                                    <td>${report.type}</td>
                                    <td>${report.employeeName}</td>
                                    <td>${report.generatedDate}</td>
                                    <td><span class="badge-tag badge-success">${report.status}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-primary">
                                            <i class="fas fa-eye"></i> View
                                        </button>
                                        <button class="btn btn-sm btn-success">
                                            <i class="fas fa-download"></i> Download
                                        </button>
                                        <button class="btn btn-sm btn-secondary">
                                            <i class="fas fa-print"></i> Print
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

    'feedback': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-comments"></i> RAG Feedback Loop & AI Correction</h3>
                </div>
                <div class="card">
                    <h4><i class="fas fa-robot"></i> AI Classification Corrections</h4>
                    <p style="color: var(--text-secondary); margin-bottom: 15px;">Mark AI misclassifications to refine the retrieval strategy and improve accuracy. Corrections are used to retrain vector embeddings.</p>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Document ID</th>
                                    <th>Filename</th>
                                    <th>AI Classification</th>
                                    <th>Correct Classification</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${dummyData.ragFeedback.map(feedback => {
                                    const doc = dummyData.documents.find(d => d.id === feedback.documentId);
                                    return `
                                        <tr>
                                            <td>${feedback.documentId}</td>
                                            <td>${doc ? doc.filename : 'N/A'}</td>
                                            <td><span class="badge-tag badge-warning">${feedback.aiClassification}</span></td>
                                            <td><span class="badge-tag badge-success">${feedback.correctClassification}</span></td>
                                            <td><span class="badge-tag ${feedback.status === 'Applied' ? 'badge-success' : 'badge-warning'}">${feedback.status}</span></td>
                                            <td>${feedback.date}</td>
                                            <td>
                                                ${feedback.status === 'Pending' ? `
                                                    <button class="btn btn-sm btn-primary">
                                                        <i class="fas fa-check"></i> Apply Correction
                                                    </button>
                                                ` : `
                                                    <span style="color: var(--text-secondary);">Applied</span>
                                                `}
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="card" style="margin-top: 20px;">
                    <h4><i class="fas fa-sync"></i> Retrain Vector Embeddings</h4>
                    <p>After corrections are applied, retrain the vector embeddings to improve classification accuracy. This updates the HNSW index with corrected classifications.</p>
                    <div style="margin-top: 15px;">
                        <button class="btn btn-primary"><i class="fas fa-sync"></i> Retrain Embeddings</button>
                        <button class="btn btn-info"><i class="fas fa-chart-line"></i> View Accuracy Metrics</button>
                    </div>
                    <div style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 8px;">
                        <h5>Feedback Loop Statistics</h5>
                        <div class="stats-grid" style="margin-top: 15px;">
                            <div class="stat-card primary">
                                <div class="stat-label">Total Corrections</div>
                                <div class="stat-value">${dummyData.ragFeedback.length}</div>
                            </div>
                            <div class="stat-card success">
                                <div class="stat-label">Applied</div>
                                <div class="stat-value">${dummyData.ragFeedback.filter(f => f.status === 'Applied').length}</div>
                            </div>
                            <div class="stat-card warning">
                                <div class="stat-label">Pending</div>
                                <div class="stat-value">${dummyData.ragFeedback.filter(f => f.status === 'Pending').length}</div>
                            </div>
                            <div class="stat-card info">
                                <div class="stat-label">Accuracy Improvement</div>
                                <div class="stat-value">+12%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    'data-ingestion': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-database"></i> Multi-Source Data Ingestion</h3>
                    <button class="btn btn-primary"><i class="fas fa-upload"></i> Upload New Source</button>
                </div>
                <div class="card" style="background: #f8fafc; margin-bottom: 20px;">
                    <h4><i class="fas fa-info-circle"></i> Supported Data Sources</h4>
                    <p style="margin-top: 10px;">The system can ingest data from multiple sources including HRIS exports, training records, and scanned 201 files via OCR. All data is automatically processed and vectorized.</p>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Source Type</th>
                                <th>Filename</th>
                                <th>Records</th>
                                <th>Status</th>
                                <th>Date Processed</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.dataSources.map(source => `
                                <tr>
                                    <td><i class="fas fa-${source.type === 'HRIS Export' ? 'file-excel' : source.type === 'Training Records' ? 'file-csv' : 'file-archive'}"></i> ${source.type}</td>
                                    <td>${source.filename}</td>
                                    <td>${source.records}</td>
                                    <td><span class="badge-tag ${source.status === 'Processed' ? 'badge-success' : 'badge-warning'}">${source.status}</span></td>
                                    <td>${source.date}</td>
                                    <td>
                                        <button class="btn btn-sm btn-primary">
                                            <i class="fas fa-eye"></i> View
                                        </button>
                                        <button class="btn btn-sm btn-info">
                                            <i class="fas fa-sync"></i> Reprocess
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div class="card" style="margin-top: 20px;">
                    <h4><i class="fas fa-upload"></i> Upload New Data Source</h4>
                    <form>
                        <div class="form-row">
                            <div class="form-group">
                                <label>Source Type</label>
                                <select name="sourceType" required>
                                    <option value="">Select Source Type</option>
                                    <option value="HRIS Export">HRIS Export (XLSX/CSV)</option>
                                    <option value="Training Records">Training Records (CSV)</option>
                                    <option value="Scanned 201 Files">Scanned 201 Files (ZIP/JPG/PDF)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Upload File</label>
                                <input type="file" name="dataFile" accept=".xlsx,.csv,.zip,.pdf,.jpg,.jpeg" required>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary">
                                <i class="fas fa-upload"></i> Process Data Source
                            </button>
                        </div>
                    </form>
                    <div style="margin-top: 20px; padding: 15px; background: #dbeafe; border-radius: 8px;">
                        <h5><i class="fas fa-lightbulb"></i> OCR Processing</h5>
                        <p style="margin-top: 10px;">Scanned 201 files are automatically processed using OCR technology. Documents are then vectorized and indexed in the HNSW vector database for semantic search.</p>
                    </div>
                </div>
            </div>
        `;
    },

    'query-tool': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-search"></i> Query & Summarization Tool</h3>
                </div>
                <div class="card" style="background: #f8fafc; margin-bottom: 20px;">
                    <h4><i class="fas fa-comment-dots"></i> Natural Language Query Interface</h4>
                    <p style="margin-top: 10px;">Pose natural language questions to summarize candidate data from the vector database. The system uses RAG (Retrieval-Augmented Generation) to provide accurate, source-attributed answers.</p>
                </div>
                <div class="card">
                    <form id="queryForm">
                        <div class="form-group">
                            <label><i class="fas fa-question-circle"></i> Enter Your Query</label>
                            <textarea name="query" rows="4" placeholder="Example: 'Show faculty eligible for Assistant Professor II' or 'List top 5 candidates by ISRP score'" required style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px;"></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary">
                                <i class="fas fa-search"></i> Execute Query
                            </button>
                            <button type="button" class="btn btn-secondary" onclick="document.getElementById('queryForm').reset()">
                                <i class="fas fa-times"></i> Clear
                            </button>
                        </div>
                    </form>
                </div>
                <div class="card" style="margin-top: 20px;">
                    <div class="card-header">
                        <h3 class="card-title"><i class="fas fa-history"></i> Query History</h3>
                    </div>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Query</th>
                                    <th>Result Summary</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${dummyData.queryHistory.map(query => `
                                    <tr>
                                        <td>"${query.query}"</td>
                                        <td>${query.result}</td>
                                        <td>${query.date}</td>
                                        <td>
                                            <button class="btn btn-sm btn-primary">
                                                <i class="fas fa-eye"></i> View Details
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="card" style="margin-top: 20px;">
                    <h4><i class="fas fa-lightbulb"></i> Example Queries</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; margin-top: 15px;">
                        <button class="btn btn-sm btn-secondary" onclick="document.querySelector('textarea[name=query]').value='Show faculty eligible for Assistant Professor II'">
                            Show eligible for Assistant Professor II
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="document.querySelector('textarea[name=query]').value='List top 5 candidates by ISRP score'">
                            Top 5 candidates
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="document.querySelector('textarea[name=query]').value='Show faculty with Very Satisfactory TER but ineligible'">
                            Very Satisfactory but ineligible
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="document.querySelector('textarea[name=query]').value='What are the training gaps in faculty?'">
                            Training gaps analysis
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
};

