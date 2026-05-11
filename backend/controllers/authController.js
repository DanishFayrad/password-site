const { db } = require('../db/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const setMasterPassword = async (req, res) => {
    try {
        const { password, confirmPassword } = req.body;

        
        if (!password || !confirmPassword) {
            return res.status(400).json({ error: "Please provide both password and confirm password." });
        }

        
        if (password !== confirmPassword) {
            return res.status(400).json({ error: "Passwords do not match. Please try again." });
        }

        
        if (password.length < 8) {
            return res.status(400).json({ error: "Password must be at least 8 characters long." });
        }

        
        const existingUser = await db('users').first();
        if (existingUser) {
            return res.status(400).json({ error: "A Master Password is already set for this device." });
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        
        await db('users').insert({
            master_password: hashedPassword
        });

        res.status(201).json({ message: "Master password has been set successfully!" });
    } catch (error) {
        console.error("Setup Error:", error);
        res.status(500).json({ error: "Internal server error during password setup." });
    }
};


const login = async (req, res) => {
    try {
        const { password } = req.body;

        
        const user = await db('users').first();
        if (!user) {
            return res.status(404).json({ error: "No Master Password found. Please set one first." });
        }

        
        const isMatch = await bcrypt.compare(password, user.master_password);
        if (!isMatch) {
            return res.status(401).json({ error: "Incorrect password. Access denied." });
        }

        
        const token = jwt.sign({ vaultId: user.id }, 'MY_SECRET_KEY', { expiresIn: '2h' });

        res.status(200).json({ 
            message: "Vault unlocked successfully!", 
            token: token 
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ error: "Internal server error during login." });
    }
};


const checkStatus = async (req, res) => {
    try {
        
        const user = await db('users').first();
        
        
        res.status(200).json({ isConfigured: !!user });
    } catch (error) {
        console.error("Status Check Error:", error);
        res.status(500).json({ error: "Could not retrieve status from database." });
    }
};

module.exports = { 
    setMasterPassword, 
    login, 
    checkStatus 
};