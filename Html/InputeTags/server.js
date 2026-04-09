const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Data file path
const dataDir = path.join(__dirname, 'data');
const dataFile = path.join(dataDir, 'submissions.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Ensure data file exists
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify({}, null, 2));
}

// Helper function to read data
function readData() {
    try {
        const data = fs.readFileSync(dataFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return {};
    }
}

// Helper function to write data
function writeData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

// API: Submit input data
app.post('/api/submit', (req, res) => {
    try {
        const { inputType, inputName, value, timestamp } = req.body;
        
        if (!inputType || !inputName) {
            return res.status(400).json({ 
                success: false, 
                message: 'Input type and name are required' 
            });
        }

        const data = readData();
        
        // Initialize array for this input type if it doesn't exist
        if (!data[inputType]) {
            data[inputType] = [];
        }

        // Add new submission
        const submission = {
            id: Date.now(),
            inputName,
            value: value || '',
            timestamp: timestamp || new Date().toISOString()
        };

        data[inputType].push(submission);
        writeData(data);

        res.json({ 
            success: true, 
            message: 'Data submitted successfully',
            data: submission
        });
    } catch (error) {
        console.error('Error submitting data:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

// API: Get all data
app.get('/api/data', (req, res) => {
    try {
        const data = readData();
        res.json({ success: true, data });
    } catch (error) {
        console.error('Error reading data:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

// API: Get data for specific input type
app.get('/api/data/:inputType', (req, res) => {
    try {
        const { inputType } = req.params;
        const data = readData();
        const typeData = data[inputType] || [];
        
        res.json({ 
            success: true, 
            data: typeData 
        });
    } catch (error) {
        console.error('Error reading data:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

// API: Get latest submission for specific input
app.get('/api/latest/:inputName', (req, res) => {
    try {
        const { inputName } = req.params;
        const data = readData();
        
        let latestSubmission = null;
        
        // Search through all input types
        for (const inputType in data) {
            const submissions = data[inputType];
            for (const submission of submissions) {
                if (submission.inputName === inputName) {
                    if (!latestSubmission || submission.id > latestSubmission.id) {
                        latestSubmission = submission;
                    }
                }
            }
        }
        
        res.json({ 
            success: true, 
            data: latestSubmission 
        });
    } catch (error) {
        console.error('Error reading data:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

// API: Clear all data
app.delete('/api/data', (req, res) => {
    try {
        writeData({});
        res.json({ 
            success: true, 
            message: 'All data cleared' 
        });
    } catch (error) {
        console.error('Error clearing data:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📁 Data stored in: ${dataFile}`);
});
