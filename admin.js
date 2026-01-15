// Administrator Role Pages

const AdminPages = {
    dashboard: () => {
        const stats = {
            totalUsers: dummyData.users.length,
            activeSessions: 12,
            pendingEvaluations: dummyData.applications.filter(a => a.status === 'Under HR Review').length,
            totalEmployees: dummyData.employees.length
        };

        return `
            <div class="stats-grid">
                <div class="stat-card primary">
                    <div class="stat-label">Total Users</div>
                    <div class="stat-value">${stats.totalUsers}</div>
                    <div class="stat-change">+2 this month</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">Active Sessions</div>
                    <div class="stat-value">${stats.activeSessions}</div>
                    <div class="stat-change">Currently online</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">Pending Evaluations</div>
                    <div class="stat-value">${stats.pendingEvaluations}</div>
                    <div class="stat-change">Awaiting HR review</div>
                </div>
                <div class="stat-card danger">
                    <div class="stat-label">Total Employees</div>
                    <div class="stat-value">${stats.totalEmployees}</div>
                    <div class="stat-change">In system</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-server"></i> Server Health</h3>
                </div>
                <div>
                    <p><strong>Uptime:</strong> 99.9% (Last 30 days)</p>
                    <p><strong>Storage Usage:</strong> 45% (450 GB / 1 TB)</p>
                    <p><strong>Performance:</strong> Excellent</p>
                    <p><strong>Last Backup:</strong> ${new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-history"></i> Recent Activity</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>User</th>
                                <th>Action</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.auditLogs.slice(0, 5).map(log => `
                                <tr>
                                    <td>${log.timestamp}</td>
                                    <td>User ${log.userId}</td>
                                    <td>${log.action}</td>
                                    <td>${log.details}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    'user-management': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-users"></i> User Management</h3>
                    <button class="btn btn-primary" onclick="navigateTo('add-user')">
                        <i class="fas fa-user-plus"></i> Add New User
                    </button>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.users.map(user => `
                                <tr>
                                    <td>${user.id}</td>
                                    <td>${user.name}</td>
                                    <td>${user.username}</td>
                                    <td>${user.email}</td>
                                    <td><span class="badge-tag badge-info">${user.role}</span></td>
                                    <td>${user.department}</td>
                                    <td><span class="badge-tag badge-success">${user.status}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-primary" onclick="navigateTo('edit-user')">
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

    'add-user': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user-plus"></i> Add New User</h3>
                </div>
                <form>
                    <div class="form-row">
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
                            <label><i class="fas fa-at"></i> Email</label>
                            <input type="email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-phone"></i> Contact No.</label>
                            <input type="tel" name="contact">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-user-tag"></i> Username</label>
                            <input type="text" name="username" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-lock"></i> Password</label>
                            <input type="password" name="password" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-briefcase"></i> Position</label>
                            <select name="position" required>
                                <option value="">Select Position</option>
                                <option value="HR Staff">HR Staff</option>
                                <option value="CAPP">CAPP</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Department</label>
                            <input type="text" name="department" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-user-shield"></i> Role</label>
                            <select name="role" required>
                                <option value="">Select Role</option>
                                <option value="admin">Administrator</option>
                                <option value="hr">HR Staff</option>
                                <option value="faculty">Faculty</option>
                                <option value="capp">CAPP Panel</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-toggle-on"></i> Account Status</label>
                            <select name="status" required>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Save User
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="navigateTo('user-management')">
                            <i class="fas fa-times"></i> Cancel
                        </button>
                    </div>
                </form>
            </div>
        `;
    },

    'edit-user': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user-edit"></i> Edit User</h3>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Surname</label>
                            <input type="text" name="surname" value="Doe" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> First Name</label>
                            <input type="text" name="firstName" value="Jane" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Middle Initial</label>
                            <input type="text" name="middleInitial" value="M" maxlength="1">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-at"></i> Email</label>
                            <input type="email" name="email" value="j.doe@university.edu" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-phone"></i> Contact No.</label>
                            <input type="tel" name="contact" value="09123456789">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-user-tag"></i> Username</label>
                            <input type="text" name="username" value="jdoe" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-lock"></i> New Password (leave blank to keep current)</label>
                            <input type="password" name="password">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-briefcase"></i> Position</label>
                            <select name="position" required>
                                <option value="CAPP">CAPP</option>
                                <option value="HR Staff">HR Staff</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Department</label>
                            <input type="text" name="department" value="Academic Affairs" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-user-shield"></i> Role</label>
                            <select name="role" required>
                                <option value="capp">CAPP Panel</option>
                                <option value="admin">Administrator</option>
                                <option value="hr">HR Staff</option>
                                <option value="faculty">Faculty</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-toggle-on"></i> Account Status</label>
                            <select name="status" required>
                                <option value="Active" selected>Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Update User
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="navigateTo('user-management')">
                            <i class="fas fa-times"></i> Cancel
                        </button>
                    </div>
                </form>
            </div>
        `;
    },

    'user-roles': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-user-shield"></i> User Roles & Permissions</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Role</th>
                                <th>Permissions</th>
                                <th>Users Count</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Administrator</strong></td>
                                <td>Full system access, user management, system settings, database management</td>
                                <td>1</td>
                                <td><button class="btn btn-sm btn-primary"><i class="fas fa-edit"></i> Edit</button></td>
                            </tr>
                            <tr>
                                <td><strong>HR Staff</strong></td>
                                <td>Employee records, document validation, evaluation engine, report generation</td>
                                <td>1</td>
                                <td><button class="btn btn-sm btn-primary"><i class="fas fa-edit"></i> Edit</button></td>
                            </tr>
                            <tr>
                                <td><strong>Faculty</strong></td>
                                <td>Profile management, document upload, view evaluation results, submit appeals</td>
                                <td>1</td>
                                <td><button class="btn btn-sm btn-primary"><i class="fas fa-edit"></i> Edit</button></td>
                            </tr>
                            <tr>
                                <td><strong>CAPP Panel</strong></td>
                                <td>View candidate reports, compliance check, deliberation notes, final recommendations</td>
                                <td>1</td>
                                <td><button class="btn btn-sm btn-primary"><i class="fas fa-edit"></i> Edit</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    'system-settings': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-cog"></i> System Settings</h3>
                </div>
                <div>
                    <h4 style="margin-bottom: 15px;"><i class="fas fa-balance-scale"></i> ISRP Criteria Management</h4>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Teaching Weight</label>
                            <input type="number" value="${dummyData.systemSettings.isrpWeights.teaching * 100}" step="1" min="0" max="100">%
                        </div>
                        <div class="form-group">
                            <label>Research Weight</label>
                            <input type="number" value="${dummyData.systemSettings.isrpWeights.research * 100}" step="1" min="0" max="100">%
                        </div>
                        <div class="form-group">
                            <label>Extension Weight</label>
                            <input type="number" value="${dummyData.systemSettings.isrpWeights.extension * 100}" step="1" min="0" max="100">%
                        </div>
                        <div class="form-group">
                            <label>Production Weight</label>
                            <input type="number" value="${dummyData.systemSettings.isrpWeights.production * 100}" step="1" min="0" max="100">%
                        </div>
                    </div>
                </div>
                <div style="margin-top: 30px;">
                    <h4 style="margin-bottom: 15px;"><i class="fas fa-graduation-cap"></i> Rank Requirements</h4>
                    <div class="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Min Years</th>
                                    <th>Min TER</th>
                                    <th>Min Units</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${Object.entries(dummyData.systemSettings.rankRequirements).map(([rank, req]) => `
                                    <tr>
                                        <td>${rank}</td>
                                        <td>${req.minYears}</td>
                                        <td>${req.minTER}</td>
                                        <td>${req.minUnits}</td>
                                        <td><button class="btn btn-sm btn-primary"><i class="fas fa-edit"></i></button></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div style="margin-top: 30px;">
                    <h4 style="margin-bottom: 15px;"><i class="fas fa-shield-alt"></i> Security Settings</h4>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Password Policy</label>
                            <select>
                                <option>Minimum 8 characters</option>
                                <option>Minimum 12 characters</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Session Timeout (minutes)</label>
                            <input type="number" value="30" min="5" max="120">
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn btn-primary"><i class="fas fa-save"></i> Save Settings</button>
                </div>
            </div>
        `;
    },

    'database-management': () => {
        const vdb = dummyData.vectorDatabase;
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-database"></i> Database Management</h3>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div class="card">
                        <h4><i class="fas fa-download"></i> Backup Database</h4>
                        <p>Last backup: ${new Date().toLocaleDateString()}</p>
                        <button class="btn btn-primary"><i class="fas fa-download"></i> Create Backup</button>
                    </div>
                    <div class="card">
                        <h4><i class="fas fa-upload"></i> Restore Database</h4>
                        <p>Restore from backup file</p>
                        <input type="file" accept=".sql,.backup" style="margin-bottom: 10px; width: 100%; padding: 8px;">
                        <button class="btn btn-warning"><i class="fas fa-upload"></i> Restore</button>
                    </div>
                    <div class="card">
                        <h4><i class="fas fa-broom"></i> Data Cleaning</h4>
                        <p>Duplicate records found: <strong>${vdb.duplicateRecords}</strong></p>
                        <button class="btn btn-danger"><i class="fas fa-broom"></i> Clean Data</button>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-header">
                        <h3 class="card-title"><i class="fas fa-vector-square"></i> Vector Database Maintenance (HNSW Indexing)</h3>
                    </div>
                    <div class="stats-grid" style="margin-bottom: 20px;">
                        <div class="stat-card primary">
                            <div class="stat-label">Total Embeddings</div>
                            <div class="stat-value">${vdb.totalEmbeddings.toLocaleString()}</div>
                            <div class="stat-change">Vectorized documents</div>
                        </div>
                        <div class="stat-card success">
                            <div class="stat-label">Indexed Documents</div>
                            <div class="stat-value">${vdb.indexedDocuments.toLocaleString()}</div>
                            <div class="stat-change">HNSW indexed</div>
                        </div>
                        <div class="stat-card warning">
                            <div class="stat-label">Storage Used</div>
                            <div class="stat-value">${vdb.storageUsed}</div>
                            <div class="stat-change">Vector storage</div>
                        </div>
                        <div class="stat-card ${vdb.healthStatus === 'Healthy' ? 'success' : 'danger'}">
                            <div class="stat-label">Health Status</div>
                            <div class="stat-value" style="font-size: 20px;">${vdb.healthStatus}</div>
                            <div class="stat-change">${vdb.hnswIndexStatus}</div>
                        </div>
                    </div>
                    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                        <h4>Vector Database Operations</h4>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-top: 15px;">
                            <button class="btn btn-primary"><i class="fas fa-sync"></i> Rebuild HNSW Index</button>
                            <button class="btn btn-success"><i class="fas fa-search"></i> Verify Embeddings</button>
                            <button class="btn btn-warning"><i class="fas fa-compress"></i> Optimize Storage</button>
                            <button class="btn btn-info"><i class="fas fa-chart-line"></i> Performance Metrics</button>
                        </div>
                        <p style="margin-top: 15px; color: var(--text-secondary); font-size: 14px;">
                            <i class="fas fa-info-circle"></i> Last index update: ${vdb.lastIndexUpdate}
                        </p>
                    </div>
                    <div>
                        <h4>Schema-Agnostic Indexing Status</h4>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>File Format</th>
                                        <th>Indexed Count</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><i class="fas fa-file-pdf"></i> PDF</td>
                                        <td>450</td>
                                        <td><span class="badge-tag badge-success">Active</span></td>
                                        <td><button class="btn btn-sm btn-primary">Manage</button></td>
                                    </tr>
                                    <tr>
                                        <td><i class="fas fa-file-word"></i> DOCX</td>
                                        <td>280</td>
                                        <td><span class="badge-tag badge-success">Active</span></td>
                                        <td><button class="btn btn-sm btn-primary">Manage</button></td>
                                    </tr>
                                    <tr>
                                        <td><i class="fas fa-file-image"></i> JPG/Scanned</td>
                                        <td>120</td>
                                        <td><span class="badge-tag badge-success">Active</span></td>
                                        <td><button class="btn btn-sm btn-primary">Manage</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    'audit-logs': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-clipboard-list"></i> Comprehensive Audit Trails & Security Logs</h3>
                    <div>
                        <input type="date" style="padding: 8px; margin-right: 10px; border: 2px solid var(--border-color); border-radius: 6px;">
                        <select style="padding: 8px; margin-right: 10px; border: 2px solid var(--border-color); border-radius: 6px;">
                            <option>All Actions</option>
                            <option>Login Attempts</option>
                            <option>Document Uploads</option>
                            <option>RAG Queries</option>
                            <option>System Changes</option>
                        </select>
                        <button class="btn btn-primary"><i class="fas fa-filter"></i> Filter</button>
                        <button class="btn btn-success"><i class="fas fa-download"></i> Export</button>
                    </div>
                </div>
                <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4><i class="fas fa-shield-alt"></i> Security Overview</h4>
                    <div class="stats-grid" style="margin-top: 15px;">
                        <div class="stat-card primary">
                            <div class="stat-label">Total Log Entries</div>
                            <div class="stat-value">${dummyData.auditLogs.length + 150}</div>
                        </div>
                        <div class="stat-card warning">
                            <div class="stat-label">Failed Logins</div>
                            <div class="stat-value">3</div>
                            <div class="stat-change">Last 24 hours</div>
                        </div>
                        <div class="stat-card success">
                            <div class="stat-label">RAG Queries</div>
                            <div class="stat-value">${dummyData.queryHistory.length}</div>
                            <div class="stat-change">Today</div>
                        </div>
                        <div class="stat-card info">
                            <div class="stat-label">Document Uploads</div>
                            <div class="stat-value">${dummyData.documents.length + 25}</div>
                            <div class="stat-change">This month</div>
                        </div>
                    </div>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Timestamp</th>
                                <th>User ID</th>
                                <th>Action Type</th>
                                <th>Details</th>
                                <th>IP Address</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.auditLogs.map(log => `
                                <tr>
                                    <td>${log.id}</td>
                                    <td>${log.timestamp}</td>
                                    <td>${log.userId}</td>
                                    <td><span class="badge-tag badge-info">${log.action}</span></td>
                                    <td>${log.details}</td>
                                    <td>192.168.1.${100 + log.id}</td>
                                    <td><span class="badge-tag badge-success">Success</span></td>
                                </tr>
                            `).join('')}
                            <tr style="background: #fee2e2;">
                                <td>6</td>
                                <td>2024-01-25 16:20:00</td>
                                <td>Unknown</td>
                                <td><span class="badge-tag badge-danger">Failed Login</span></td>
                                <td>Invalid credentials attempted</td>
                                <td>192.168.1.105</td>
                                <td><span class="badge-tag badge-danger">Failed</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div style="margin-top: 20px; padding: 15px; background: #fef3c7; border-radius: 8px;">
                    <h4><i class="fas fa-info-circle"></i> Compliance & Accountability</h4>
                    <p style="margin-top: 10px;">All system activities are logged for institutional accountability and compliance with data privacy regulations. Logs include login attempts, document uploads, RAG-generated queries, and system configuration changes.</p>
                </div>
            </div>
        `;
    },

    'monitoring': () => {
        return `
            <div class="stats-grid">
                <div class="stat-card primary">
                    <div class="stat-label">CPU Usage</div>
                    <div class="stat-value">45%</div>
                    <div class="stat-change">Normal</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">Memory Usage</div>
                    <div class="stat-value">62%</div>
                    <div class="stat-change">Normal</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">Storage</div>
                    <div class="stat-value">450 GB</div>
                    <div class="stat-change">45% used</div>
                </div>
                <div class="stat-card danger">
                    <div class="stat-label">Error Rate</div>
                    <div class="stat-value">0.1%</div>
                    <div class="stat-change">Low</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-exclamation-triangle"></i> Error Logs</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>Level</th>
                                <th>Message</th>
                                <th>Source</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2024-01-25 10:30:00</td>
                                <td><span class="badge-tag badge-warning">Warning</span></td>
                                <td>Slow query detected</td>
                                <td>Database</td>
                            </tr>
                            <tr>
                                <td>2024-01-25 09:15:00</td>
                                <td><span class="badge-tag badge-info">Info</span></td>
                                <td>Backup completed successfully</td>
                                <td>System</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }
};

