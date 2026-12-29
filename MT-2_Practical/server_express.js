
const express = require('express');
const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');
const app = express();
const PORT = 3000;
const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);
app.get(['/', '/home'], (req, res) => {
    fs.readFile(path.join(__dirname, 'home.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Home page');
        }
        res.send(data);
    });
});

app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'about.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading About page');
        }
        res.send(data);
    });
});
app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'contact.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Contact page');
        }
        res.send(data);
    });
});
async function startServer() {
    try {
        await client.connect();

        console.log("MongoDB connected successfully!");

        const db = client.db("myDatabase");
        const collection = db.collection("users");
        await collection.insertOne({
            name: "Arpita",
            course: "CSE-DS"
        });

        console.log("Data inserted successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (err) {
        console.log("MongoDB connection error:", err);
    }
}
startServer();