// CAPP Panel Role Pages

const CAPPPages = {
    dashboard: () => {
        const eligible = dummyData.cappCandidates.filter(c => c.status === 'Pending Review').length;
        const underReview = dummyData.cappCandidates.filter(c => c.status === 'Under Deliberation').length;
        
        return `
            <div class="stats-grid">
                <div class="stat-card primary">
                    <div class="stat-label">Eligible Candidates</div>
                    <div class="stat-value">${eligible}</div>
                    <div class="stat-change">Awaiting review</div>
                </div>
                <div class="stat-card warning">
                    <div class="stat-label">Under Deliberation</div>
                    <div class="stat-value">${underReview}</div>
                    <div class="stat-change">In progress</div>
                </div>
                <div class="stat-card success">
                    <div class="stat-label">Recommended</div>
                    <div class="stat-value">0</div>
                    <div class="stat-change">This cycle</div>
                </div>
                <div class="stat-card danger">
                    <div class="stat-label">Not Recommended</div>
                    <div class="stat-value">0</div>
                    <div class="stat-change">This cycle</div>
                </div>
            </div>

            <div class="card" style="margin-top: 20px;">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-chart-pie"></i> ISRP Score Distribution</h3>
                </div>
                <div style="height: 300px; position: relative;">
                    <canvas id="scoreDistributionChart"></canvas>
                </div>
            </div>

            <div class="card" style="margin-top: 20px;">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-chart-bar"></i> Category Performance Trends</h3>
                </div>
                <div style="height: 300px; position: relative;">
                    <canvas id="categoryTrendsChart"></canvas>
                </div>
            </div>
            <script>
                // Score Distribution Chart
                const ctx1 = document.getElementById('scoreDistributionChart');
                if (ctx1) {
                    new Chart(ctx1, {
                        type: 'doughnut',
                        data: {
                            labels: ['85-100', '75-84', '65-74', 'Below 65'],
                            datasets: [{
                                data: [2, 1, 0, 0],
                                backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { position: 'bottom' },
                                title: { display: true, text: 'ISRP Score Distribution' }
                            }
                        }
                    });
                }

                // Category Trends Chart
                const ctx2 = document.getElementById('categoryTrendsChart');
                if (ctx2) {
                    new Chart(ctx2, {
                        type: 'bar',
                        data: {
                            labels: ['Teaching', 'Research', 'Extension', 'Production'],
                            datasets: [{
                                label: 'Average Scores',
                                data: [26.5, 32.5, 16.5, 15.5],
                                backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: { beginAtZero: true, max: 40 }
                            },
                            plugins: {
                                legend: { display: false },
                                title: { display: true, text: 'Average Category Scores' }
                            }
                        }
                    });
                }
            </script>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-users"></i> Eligible Candidates List</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Current Rank</th>
                                <th>Target Rank</th>
                                <th>ISRP Score</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.cappCandidates.map(candidate => `
                                <tr>
                                    <td>${candidate.employeeId}</td>
                                    <td>${candidate.name}</td>
                                    <td>${candidate.currentRank}</td>
                                    <td>${candidate.targetRank}</td>
                                    <td><strong>${candidate.isrpScore}</strong></td>
                                    <td><span class="badge-tag ${candidate.status === 'Pending Review' ? 'badge-warning' : 'badge-info'}">${candidate.status}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-primary" onclick="navigateTo('candidate-reports')">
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

    'candidate-reports': () => {
        const candidate = dummyData.cappCandidates[0];
        const application = dummyData.applications.find(a => a.employeeId === candidate.employeeId);
        
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-file-alt"></i> Standardized Reporting - ${candidate.name}</h3>
                    <div>
                        <button class="btn btn-primary"><i class="fas fa-file-pdf"></i> CAPP Form 2</button>
                        <button class="btn btn-success"><i class="fas fa-file-pdf"></i> CAPP Form 3</button>
                        <button class="btn btn-info"><i class="fas fa-print"></i> Print</button>
                    </div>
                </div>
                <div class="card" style="background: #f8fafc; margin-bottom: 20px;">
                    <h4><i class="fas fa-info-circle"></i> CAPP-Ready Reports</h4>
                    <p style="margin-top: 10px;">These reports are generated with precise point breakdowns following ISRP 2005 Table of Weights. All calculations are verified for compliance.</p>
                </div>
                <div class="card" style="background: #f8fafc; margin-bottom: 20px;">
                    <h4>Candidate Information</h4>
                    <div class="form-row">
                        <div><strong>Name:</strong> ${candidate.name}</div>
                        <div><strong>Current Rank:</strong> ${candidate.currentRank}</div>
                        <div><strong>Target Rank:</strong> ${candidate.targetRank}</div>
                        <div><strong>ISRP Score:</strong> <span style="font-size: 24px; color: var(--primary-color);">${candidate.isrpScore}</span></div>
                    </div>
                </div>
                ${application ? `
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title"><i class="fas fa-chart-pie"></i> CAPP Form 2 - Faculty Evaluation Summary</h3>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Raw Points</th>
                                        <th>Weight</th>
                                        <th>Weighted Points</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Teaching</td>
                                        <td>30</td>
                                        <td>30%</td>
                                        <td><strong>${application.categoryScores.teaching}</strong></td>
                                    </tr>
                                    <tr>
                                        <td>Research</td>
                                        <td>35</td>
                                        <td>35%</td>
                                        <td><strong>${application.categoryScores.research}</strong></td>
                                    </tr>
                                    <tr>
                                        <td>Extension</td>
                                        <td>20</td>
                                        <td>20%</td>
                                        <td><strong>${application.categoryScores.extension}</strong></td>
                                    </tr>
                                    <tr>
                                        <td>Production</td>
                                        <td>18</td>
                                        <td>15%</td>
                                        <td><strong>${application.categoryScores.production}</strong></td>
                                    </tr>
                                    <tr style="background: #f8fafc; font-weight: bold;">
                                        <td>Total ISRP Score</td>
                                        <td colspan="2"></td>
                                        <td><strong style="font-size: 20px;">${application.isrpScore}</strong></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title"><i class="fas fa-list-alt"></i> CAPP Form 3 - Detailed Scoring Breakdown</h3>
                        </div>
                        <div>
                            <h4>Teaching Category (30%)</h4>
                            <ul>
                                <li>Teaching Load: 18 units - 10 points</li>
                                <li>Student Evaluations: Very Satisfactory - 10 points</li>
                                <li>Teaching Innovations: 5 points</li>
                            </ul>
                            <h4 style="margin-top: 20px;">Research Category (35%)</h4>
                            <ul>
                                <li>Published Research Papers: 3 papers - 20 points</li>
                                <li>Research Projects: 2 projects - 10 points</li>
                            </ul>
                            <h4 style="margin-top: 20px;">Extension Category (20%)</h4>
                            <ul>
                                <li>Community Service: 10 points</li>
                                <li>Training Programs: 5 points</li>
                            </ul>
                            <h4 style="margin-top: 20px;">Production Category (15%)</h4>
                            <ul>
                                <li>Creative Works: 8 points</li>
                                <li>Consultancy: 7.5 points</li>
                            </ul>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    },

    'compliance-check': () => {
        const candidate = dummyData.cappCandidates[0];
        const emp = dummyData.employees.find(e => e.employeeId === candidate.employeeId);
        const req = dummyData.systemSettings.rankRequirements['Associate Professor I'];
        
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-check-double"></i> Compliance Check - ${candidate.name}</h3>
                </div>
                <div class="card" style="background: #f8fafc;">
                    <h4>ISRP Rule Verification</h4>
                    <div style="margin-top: 20px;">
                        <div style="padding: 15px; background: white; margin-bottom: 10px; border-radius: 8px; border-left: 4px solid var(--secondary-color);">
                            <strong>Years in Service:</strong> ${emp.yearsInService} years
                            <span class="badge-tag badge-success" style="float: right;">
                                ${emp.yearsInService >= req.minYears ? '✓ Meets requirement' : '✗ Does not meet'}
                            </span>
                        </div>
                        <div style="padding: 15px; background: white; margin-bottom: 10px; border-radius: 8px; border-left: 4px solid var(--secondary-color);">
                            <strong>TER Rating:</strong> ${emp.terRating}
                            <span class="badge-tag badge-success" style="float: right;">
                                ${emp.terRating === req.minTER || emp.terRating === 'Outstanding' ? '✓ Meets requirement' : '✗ Does not meet'}
                            </span>
                        </div>
                        <div style="padding: 15px; background: white; margin-bottom: 10px; border-radius: 8px; border-left: 4px solid var(--secondary-color);">
                            <strong>Teaching Load:</strong> ${emp.teachingLoad} units
                            <span class="badge-tag badge-success" style="float: right;">
                                ${emp.teachingLoad >= req.minUnits ? '✓ Meets requirement' : '✗ Does not meet'}
                            </span>
                        </div>
                        <div style="padding: 15px; background: white; margin-bottom: 10px; border-radius: 8px; border-left: 4px solid var(--secondary-color);">
                            <strong>ISRP Score:</strong> ${candidate.isrpScore}
                            <span class="badge-tag badge-success" style="float: right;">
                                ${candidate.isrpScore >= dummyData.systemSettings.thresholds.minScore ? '✓ Meets threshold' : '✗ Below threshold'}
                            </span>
                        </div>
                    </div>
                    <div style="margin-top: 20px; padding: 20px; background: white; border-radius: 8px;">
                        <h4>Overall Compliance Status</h4>
                        <p style="font-size: 18px; margin-top: 10px;">
                            <span class="badge-tag badge-success" style="font-size: 16px;">✓ COMPLIANT</span>
                        </p>
                        <p style="margin-top: 10px; color: var(--text-secondary);">
                            All ISRP requirements are met. Candidate is eligible for promotion.
                        </p>
                    </div>
                </div>
            </div>
        `;
    },

    'deliberation-notes': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-sticky-note"></i> Deliberation Notes</h3>
                </div>
                <div class="form-row" style="margin-bottom: 20px;">
                    <div class="form-group">
                        <label>Select Candidate</label>
                        <select style="width: 100%; padding: 12px;">
                            <option value="">Select Candidate</option>
                            ${dummyData.cappCandidates.map(c => `
                                <option value="${c.employeeId}">${c.name} - ${c.targetRank}</option>
                            `).join('')}
                        </select>
                    </div>
                </div>
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Panel Member</label>
                            <input type="text" value="Prof. Jane Doe" readonly style="background: #f1f5f9;">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-calendar"></i> Date</label>
                            <input type="date" value="${new Date().toISOString().split('T')[0]}" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-comment"></i> Deliberation Notes</label>
                            <textarea name="notes" rows="8" required style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px;" placeholder="Enter your deliberation notes, observations, and comments about the candidate..."></textarea>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Save Notes
                        </button>
                    </div>
                </form>
            </div>

            <div class="card" style="margin-top: 20px;">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-history"></i> Previous Deliberation Notes</h3>
                </div>
                <div>
                    <div style="padding: 20px; background: #f8fafc; margin-bottom: 15px; border-radius: 8px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <strong>Prof. Jane Doe</strong>
                            <span style="color: var(--text-secondary);">2024-01-23</span>
                        </div>
                        <p style="color: var(--text-primary);">
                            Candidate demonstrates strong research background with 3 published papers. Teaching performance is excellent. 
                            Overall ISRP score meets the threshold. Recommend for promotion.
                        </p>
                    </div>
                    <div style="padding: 20px; background: #f8fafc; border-radius: 8px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                            <strong>Prof. John Smith</strong>
                            <span style="color: var(--text-secondary);">2024-01-22</span>
                        </div>
                        <p style="color: var(--text-primary);">
                            Good extension activities. Research output is commendable. All requirements met.
                        </p>
                    </div>
                </div>
            </div>
        `;
    },

    'final-recommendation': () => {
        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-gavel"></i> Final Recommendation</h3>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Current Rank</th>
                                <th>Target Rank</th>
                                <th>ISRP Score</th>
                                <th>Status</th>
                                <th>Recommendation</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dummyData.cappCandidates.map(candidate => `
                                <tr>
                                    <td>${candidate.employeeId}</td>
                                    <td>${candidate.name}</td>
                                    <td>${candidate.currentRank}</td>
                                    <td>${candidate.targetRank}</td>
                                    <td><strong>${candidate.isrpScore}</strong></td>
                                    <td><span class="badge-tag ${candidate.status === 'Pending Review' ? 'badge-warning' : 'badge-info'}">${candidate.status}</span></td>
                                    <td>
                                        <select class="recommendation-select" style="padding: 8px; border-radius: 4px; border: 2px solid var(--border-color);">
                                            <option value="">Select</option>
                                            <option value="recommended">Recommended for Promotion</option>
                                            <option value="not-recommended">Not Recommended</option>
                                            <option value="further-review">Needs Further Review</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button class="btn btn-sm btn-primary">
                                            <i class="fas fa-save"></i> Save
                                        </button>
                                        <button class="btn btn-sm btn-success">
                                            <i class="fas fa-check"></i> Finalize
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="card" style="margin-top: 20px; background: #fef3c7;">
                <h4><i class="fas fa-info-circle"></i> Recommendation Guidelines</h4>
                <ul style="margin-top: 15px;">
                    <li><strong>Recommended for Promotion:</strong> Candidate meets all requirements and ISRP score is above threshold.</li>
                    <li><strong>Not Recommended:</strong> Candidate does not meet requirements or ISRP score is below threshold.</li>
                    <li><strong>Needs Further Review:</strong> Additional information or clarification is needed before making a decision.</li>
                </ul>
            </div>
        `;
    }
};



