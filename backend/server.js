const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { executeQuery, closeConnection } = require('./db'); // Your DB connector

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

// Single client credentials
const CLIENT_USERNAME = "AfsalAppu";
const CLIENT_PASSWORD = "Appu@afsal4854";

// --- Authentication Endpoint for Client ---
app.post('/api/client-login', (req, res) => {
    const { username, password } = req.body;

    if (username === CLIENT_USERNAME && password === CLIENT_PASSWORD) {
        return res.json({ message: 'Login successful' });
    } else {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
});

// --- Property Endpoints ---

// Get all properties (public)
app.get('/api/properties', async (req, res) => {
    try {
        const properties = await executeQuery("SELECT * FROM properties");
        res.json(properties);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch properties.' });
    }
});

// Add a new property (client only)
app.post('/api/properties', async (req, res) => {
    const { title, description, price, location, property_type, bedrooms, area, city, state, image_url } = req.body;
    try {
        const insertResult = await executeQuery(
            "INSERT INTO properties (title, description, price, location, property_type, bedrooms, area, city, state, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [title, description, price, location, property_type, bedrooms, area, city, state, image_url]
        );
        res.status(201).json({ message: 'Property added successfully!', property_id: insertResult.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error adding property.' });
    }
});

// Delete a property (client only)
app.delete('/api/properties/:id', async (req, res) => {
    const property_id = req.params.id;
    try {
        const result = await executeQuery(
            "DELETE FROM properties WHERE property_id = ?",
            [property_id]
        );
        if (result.affectedRows > 0) {
            res.json({ message: 'Property deleted successfully!' });
        } else {
            res.status(404).json({ error: 'Property not found.' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error deleting property.' });
    }
});

// --- Start server ---
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

process.on('SIGINT', () => {
    closeConnection();
    process.exit();
});
