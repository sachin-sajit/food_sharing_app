require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const Airtable = require('airtable');

const app = express();
const PORT = 3000;

// Airtable Configuration
const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(process.env.AIRTABLE_BASE_ID);
const TABLE_NAME = process.env.AIRTABLE_TABLE_NAME || 'Users';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files

// Helper: Find user by email
async function findUserByEmail(email) {
    try {
        const records = await base(TABLE_NAME).select({
            filterByFormula: `{Email} = '${email}'`,
            maxRecords: 1
        }).firstPage();

        if (records.length > 0) {
            return { id: records[0].id, ...records[0].fields };
        }
        return null;
    } catch (error) {
        console.error("Airtable Error (Find):", error);
        throw error;
    }
}

// Helper: Find user by username
async function findUserByUsername(username) {
    try {
        const records = await base(TABLE_NAME).select({
            filterByFormula: `{Username} = '${username}'`,
            maxRecords: 1
        }).firstPage();

        if (records.length > 0) {
            return { id: records[0].id, ...records[0].fields };
        }
        return null;
    } catch (error) {
        console.error("Airtable Error (Find):", error);
        throw error;
    }
}

// Routes

// Register
app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Check if user exists
        const existingEmail = await findUserByEmail(email);
        if (existingEmail) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        const existingUsername = await findUserByUsername(username);
        if (existingUsername) {
            return res.status(400).json({ success: false, message: 'Username already taken' });
        }

        // Create user
        await base(TABLE_NAME).create([
            {
                "fields": {
                    "Username": username,
                    "Email": email,
                    "Password": password // Note: In production, hash passwords!
                }
            }
        ]);

        res.json({ success: true, message: 'Registration successful' });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ success: false, message: 'Server error during registration' });
    }
});

// User Login
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await findUserByEmail(email);

        if (user && user.Password === password) {
            res.json({ success: true, message: 'Login successful' });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ success: false, message: 'Server error during login' });
    }
});

// Admin Login (Hardcoded for simplicity)
app.post('/api/admin-login', (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "admin123") {
        res.json({ success: true, message: 'Admin login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
