// Dummy Data for the System

const dummyData = {
    users: [
        { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'John Admin', email: 'admin@university.edu', position: 'System Administrator', department: 'IT', status: 'Active' },
        { id: 2, username: 'hr', password: 'hr123', role: 'hr', name: 'Maria HR', email: 'hr@university.edu', position: 'HR Manager', department: 'Human Resources', status: 'Active' },
        { id: 3, username: 'faculty', password: 'faculty123', role: 'faculty', name: 'Dr. Robert Smith', email: 'r.smith@university.edu', position: 'Assistant Professor II', department: 'Computer Science', status: 'Active' },
        { id: 4, username: 'capp', password: 'capp123', role: 'capp', name: 'Prof. Jane Doe', email: 'j.doe@university.edu', position: 'CAPP Chair', department: 'Academic Affairs', status: 'Active' }
    ],

    employees: [
        { 
            id: 1, employeeId: 'EMP001', surname: 'Smith', firstName: 'Robert', middleInitial: 'A', 
            birthdate: '1980-05-15', sex: 'Male', civilStatus: 'Married', position: 'Assistant Professor II', 
            department: 'Computer Science', employmentStatus: 'Permanent', dateHired: '2015-06-01', 
            yearsInService: 9, teachingLoad: 18, terRating: 'Very Satisfactory', currentRank: 'Assistant Professor II'
        },
        { 
            id: 2, employeeId: 'EMP002', surname: 'Garcia', firstName: 'Maria', middleInitial: 'B', 
            birthdate: '1975-03-20', sex: 'Female', civilStatus: 'Married', position: 'Associate Professor I', 
            department: 'Mathematics', employmentStatus: 'Permanent', dateHired: '2010-08-15', 
            yearsInService: 14, teachingLoad: 15, terRating: 'Outstanding', currentRank: 'Associate Professor I'
        },
        { 
            id: 3, employeeId: 'EMP003', surname: 'Reyes', firstName: 'Juan', middleInitial: 'C', 
            birthdate: '1985-11-10', sex: 'Male', civilStatus: 'Single', position: 'Instructor III', 
            department: 'Engineering', employmentStatus: 'Permanent', dateHired: '2018-01-10', 
            yearsInService: 6, teachingLoad: 20, terRating: 'Satisfactory', currentRank: 'Instructor III'
        },
        { 
            id: 4, employeeId: 'EMP004', surname: 'Tan', firstName: 'Anna', middleInitial: 'D', 
            birthdate: '1978-07-25', sex: 'Female', civilStatus: 'Married', position: 'Professor I', 
            department: 'Physics', employmentStatus: 'Permanent', dateHired: '2005-09-01', 
            yearsInService: 19, teachingLoad: 12, terRating: 'Outstanding', currentRank: 'Professor I'
        }
    ],

    applications: [
        {
            id: 1, employeeId: 'EMP001', employeeName: 'Robert A. Smith', currentRank: 'Assistant Professor II',
            targetRank: 'Associate Professor I', status: 'Under HR Review', submittedDate: '2024-01-15',
            isrpScore: 85.5, eligibility: 'Eligible', documents: ['Diploma', 'TER', 'Research Papers'],
            categoryScores: { teaching: 25, research: 30, extension: 15, production: 15.5 }
        },
        {
            id: 2, employeeId: 'EMP002', employeeName: 'Maria B. Garcia', currentRank: 'Associate Professor I',
            targetRank: 'Associate Professor II', status: 'Pending', submittedDate: '2024-01-20',
            isrpScore: 92.0, eligibility: 'Eligible', documents: ['Diploma', 'TER', 'Research Papers', 'Certificates'],
            categoryScores: { teaching: 28, research: 35, extension: 18, production: 11 }
        },
        {
            id: 3, employeeId: 'EMP003', employeeName: 'Juan C. Reyes', currentRank: 'Instructor III',
            targetRank: 'Assistant Professor I', status: 'Ineligible', submittedDate: '2024-01-10',
            isrpScore: 65.0, eligibility: 'Ineligible', reason: 'Insufficient years in service',
            documents: ['Diploma', 'TER'], categoryScores: { teaching: 20, research: 15, extension: 10, production: 20 }
        }
    ],

    documents: [
        { id: 1, employeeId: 'EMP001', type: 'Diploma', filename: 'diploma_bachelor.pdf', status: 'Validated', uploadDate: '2024-01-10' },
        { id: 2, employeeId: 'EMP001', type: 'TER', filename: 'ter_2023.pdf', status: 'Validated', uploadDate: '2024-01-12' },
        { id: 3, employeeId: 'EMP001', type: 'Research Paper', filename: 'research_ai.pdf', status: 'Pending', uploadDate: '2024-01-14' },
        { id: 4, employeeId: 'EMP002', type: 'Diploma', filename: 'diploma_masters.pdf', status: 'Validated', uploadDate: '2024-01-18' },
        { id: 5, employeeId: 'EMP002', type: 'Certificate', filename: 'cert_training.pdf', status: 'Validated', uploadDate: '2024-01-19' }
    ],

    auditLogs: [
        { id: 1, userId: 1, action: 'Login', timestamp: '2024-01-25 09:00:00', details: 'User logged in' },
        { id: 2, userId: 2, action: 'Document Upload', timestamp: '2024-01-25 10:15:00', details: 'Uploaded TER document' },
        { id: 3, userId: 1, action: 'User Created', timestamp: '2024-01-25 11:30:00', details: 'Created new HR user' },
        { id: 4, userId: 2, action: 'Evaluation Run', timestamp: '2024-01-25 14:20:00', details: 'Ran evaluation for EMP001' },
        { id: 5, userId: 3, action: 'Document Upload', timestamp: '2024-01-25 15:45:00', details: 'Uploaded research paper' }
    ],

    systemSettings: {
        isrpWeights: { teaching: 0.30, research: 0.35, extension: 0.20, production: 0.15 },
        rankRequirements: {
            'Assistant Professor I': { minYears: 3, minTER: 'Satisfactory', minUnits: 15 },
            'Assistant Professor II': { minYears: 5, minTER: 'Satisfactory', minUnits: 15 },
            'Associate Professor I': { minYears: 7, minTER: 'Very Satisfactory', minUnits: 12 },
            'Associate Professor II': { minYears: 9, minTER: 'Very Satisfactory', minUnits: 12 }
        },
        thresholds: { minScore: 75, maxScore: 100 }
    },

    reports: [
        { id: 1, type: 'CAPP Form 2', employeeName: 'Robert A. Smith', generatedDate: '2024-01-20', status: 'Generated' },
        { id: 2, type: 'CAPP Form 3', employeeName: 'Robert A. Smith', generatedDate: '2024-01-20', status: 'Generated' },
        { id: 3, type: 'CAPP Form 2', employeeName: 'Maria B. Garcia', generatedDate: '2024-01-22', status: 'Generated' }
    ],

    cappCandidates: [
        { id: 1, employeeId: 'EMP001', name: 'Robert A. Smith', currentRank: 'Assistant Professor II', 
          targetRank: 'Associate Professor I', isrpScore: 85.5, status: 'Pending Review', reviewDate: null },
        { id: 2, employeeId: 'EMP002', name: 'Maria B. Garcia', currentRank: 'Associate Professor I', 
          targetRank: 'Associate Professor II', isrpScore: 92.0, status: 'Under Deliberation', reviewDate: '2024-01-23' }
    ],

    vectorDatabase: {
        totalEmbeddings: 1250,
        indexedDocuments: 850,
        duplicateRecords: 12,
        healthStatus: 'Healthy',
        lastIndexUpdate: '2024-01-25 10:30:00',
        hnswIndexStatus: 'Active',
        storageUsed: '2.5 GB'
    },

    dataSources: [
        { id: 1, type: 'HRIS Export', filename: 'hris_export_2024.xlsx', records: 450, status: 'Processed', date: '2024-01-20' },
        { id: 2, type: 'Training Records', filename: 'training_logs_2024.csv', records: 320, status: 'Processed', date: '2024-01-21' },
        { id: 3, type: 'Scanned 201 Files', filename: '201_files_batch_1.zip', records: 180, status: 'Processing', date: '2024-01-25' }
    ],

    anomalies: [
        { id: 1, employeeId: 'EMP003', type: 'Unusual Scoring Pattern', description: 'Research score increased by 15 points in one cycle', severity: 'High', detectedDate: '2024-01-24' },
        { id: 2, employeeId: 'EMP005', type: 'Potential Duplicate', description: 'Similar document uploaded twice', severity: 'Medium', detectedDate: '2024-01-23' },
        { id: 3, employeeId: 'EMP001', type: 'Missing Document', description: 'Research papers not validated', severity: 'Low', detectedDate: '2024-01-22' }
    ],

    ragFeedback: [
        { id: 1, documentId: 3, aiClassification: 'Certificate', correctClassification: 'Research Paper', status: 'Pending', date: '2024-01-24' },
        { id: 2, documentId: 5, aiClassification: 'Diploma', correctClassification: 'Training Certificate', status: 'Applied', date: '2024-01-23' }
    ],

    trends: [
        { category: 'Teaching', trend: 'Increasing', change: '+5%', description: 'Average teaching scores increased over last 3 cycles' },
        { category: 'Research', trend: 'Stable', change: '0%', description: 'Research output remains consistent' },
        { category: 'Extension', trend: 'Decreasing', change: '-3%', description: 'Extension activities showing decline' },
        { category: 'Training Gaps', trend: 'Identified', change: 'N/A', description: 'Gap identified in faculty training programs' }
    ],

    queryHistory: [
        { id: 1, query: 'Show faculty eligible for Assistant Professor II', result: '3 candidates found', date: '2024-01-25 09:15:00' },
        { id: 2, query: 'List top 5 candidates by ISRP score', result: '5 candidates returned', date: '2024-01-25 10:30:00' },
        { id: 3, query: 'What documents are missing for EMP001?', result: 'Research Papers (2 required)', date: '2024-01-25 11:45:00' }
    ]
};

