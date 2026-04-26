const mysql = require('mysql2');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

var app = express();
app.use(cors());
app.use(bodyParser.json());

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "sample",
    port: 3307
});

app.post("/api/testhttp/feedback", (req, res) => {  
    const tabletname = req.body.tabletname;
    const review = req.body.review;
    const rating = req.body.rating;
    const feedbackQuery = `INSERT INTO feedbacks (tabletname, review, rating) VALUES (?, ?, ?)`;
    connection.query(feedbackQuery, [tabletname, review, rating], (err, result) => {
        if (err) {
            console.log("Error in executing query");
            res.status(500).json({ message: "Error adding feedback" });
        } else {
            res.status(200).json({ message: "Feedback Added Successfully" });
        }
    });
});

app.post("/api/testhttp/user1", (req, res) => { ///log in
    const name = req.body.name;
    const password = req.body.password;

    const isUserQuery = `SELECT * FROM users WHERE name = ? AND password = ?`;
    connection.query(isUserQuery, [name, password], (err, result) => {
        if (err) {
            console.log("Error in query");
            res.status(500).json({ message: "Error checking user" });
        } else {
            if (result.length === 0) {
                res.status(200).json({ message: "Invalid credentials" });
            } else {
                console.log("User Exist");
                res.status(200).json({ message: "Login successful" });
            }
        }
    });
});

app.post("/api/testhttp/user", (req, res) => { //sign up
    const name = req.body.name;
    const password = req.body.password;
    // Check if the user already exists
    const isUserQuery = `SELECT * FROM users WHERE name = ?`;
    connection.query(isUserQuery, [name], (err, result) => {
        if (err) {
            console.log("Error in query");
            res.status(500).json({ message: "Error checking user" });
        } else {
            if (result.length === 0) {
                // User does not exist, create a new account
                console.log("New user Signed In:",name);

                const createUserQuery = `INSERT INTO users (name, password) VALUES (?, ?)`;
                connection.query(createUserQuery, [name, password], (err, result) => {
                    if (err) {
                        console.log("Error in creating user");
                        res.status(500).json({ message: "Error creating user" });
                    } else {
                        res.status(200).json({ message: "Sign Up Successful" });
                    }
                });
            } else {
                // User already exists, return an error message
                console.log("New user Logged In:",name);

                res.status(200).json({ message: "User already exists" });
            }
        }
    });
});

app.post("/startServer", (req, res) => {
    // Perform your desired server-side operation here
    console.log("Server on port 3000 is performing some operation.");
    res.status(200).send("Operation completed successfully.");
});

app.listen(3000, () => {
    console.log("Serving at port 3000\n");
});
