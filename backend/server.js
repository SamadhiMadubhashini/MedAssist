const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// MongoDB Connection
const uri = process.env.MONGO_URI;
mongoose.connect(uri)
    .then(() => console.log("✅ MongoDB Cloud Connected Successfully!"))
    .catch(err => console.error("❌ Connection Error: ", err));

// --- 1. SCHEMAS  ---

// Medication Schema
const medicationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    dosage: String,
    times: { type: Array, default: [] },
    duration: String,
    instructions: String,
    medicineImage: String,
    status: { type: String, default: 'active' },
    createdAt: { type: Date, default: Date.now }
});
const Medication = mongoose.model('Medication', medicationSchema);

// User Schema (For Login System)
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // To keep it simple, no hashing is currently done.
    createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);


// --- 2. API ROUTES (related Medication) ---

app.get('/', (req, res) => {
    res.send("🚀 MedAssist Backend is up and running!");
});

app.post('/api/medicine/add', async (req, res) => {
    try {
        const { name, times } = req.body;
        const existingMed = await Medication.findOne({ name, times: { $all: times } });
        if (existingMed) {
            return res.status(200).json({ message: "Already exists" }); 
        }
        const newMed = new Medication(req.body);
        await newMed.save();
        res.status(201).json({ message: "Medication added! ✅" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/medicine/all', async (req, res) => {
    try {
        const medicines = await Medication.find().sort({ createdAt: -1 });
        res.json(medicines);
    } catch (error) {
        res.status(500).json({ error: "Data retrieval error!" });
    }
});

app.delete('/api/medicine/delete/:id', async (req, res) => {
    try {
        await Medication.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted!" });
    } catch (error) {
        res.status(500).json({ error: "Delete error!" });
    }
});


// --- 3. AUTH ROUTES (Login & Sign Up) ---

// Sign Up: Create New Account
app.post('/api/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check Email is already exist or not
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email is already registered!" });
        }

        const newUser = new User({ email, password });
        await newUser.save();
        console.log(`👤 New user registered: ${email}`);
        res.status(201).json({ message: "Account created successfully! ✅" });
    } catch (err) {
        console.error("🔴 Signup Error:", err.message);
        res.status(500).json({ message: "Error creating account" });
    }
});

// Login: Check the account (Validation)
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Searching for a user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found! Please Sign Up." });
        }

        // Matching the password
        if (user.password === password) {
            console.log(`🔓 Login Success: ${email}`);
            res.status(200).json({ message: "Login Successful! ✔️", userEmail: user.email });
        } else {
            res.status(401).json({ message: "Incorrect password! ❌" });
        }
    } catch (err) {
        console.error("🔴 Login Error:", err.message);
        res.status(500).json({ message: "Server error during login" });
    }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', ()=> {
    console.log(`🚀 Backend server is running on port ${PORT}.`);
});