/*
const { db } = require('../db/db');


const getFingerprints = async (req, res) => {
    try {
        const fingerprints = await db('fingerprints')
            .orderBy('created_at', 'asc');

        res.status(200).json({
            message: "Fingerprints fetched successfully",
            fingerprints: fingerprints
        });
    } catch (error) {
        console.error("Get Fingerprints Error:", error);
        res.status(500).json({ error: "Could not fetch fingerprints." });
    }
};


const addFingerprint = async (req, res) => {
    try {
        
        const existing = await db('fingerprints').count('id as count').first();
        const count = existing.count || 0;
        const autoName = `Fingerprint ${Number(count) + 1}`;

        const [newId] = await db('fingerprints').insert({
            name: autoName
        });

        res.status(201).json({
            message: "Fingerprint added successfully!",
            fingerprint: {
                id: newId,
                name: autoName
            }
        });
    } catch (error) {
        console.error("Add Fingerprint Error:", error);
        res.status(500).json({ error: "Could not add fingerprint." });
    }
};


const renameFingerprint = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        if (!name || name.trim() === '') {
            return res.status(400).json({ 
                error: "Fingerprint name is required." 
            });
        }

        const fingerprint = await db('fingerprints').where({ id }).first();
        if (!fingerprint) {
            return res.status(404).json({ error: "Fingerprint not found." });
        }

        await db('fingerprints').where({ id }).update({ 
            name: name.trim() 
        });

        res.status(200).json({ 
            message: "Fingerprint renamed successfully!",
            fingerprint: { id, name: name.trim() }
        });
    } catch (error) {
        console.error("Rename Fingerprint Error:", error);
        res.status(500).json({ error: "Could not rename fingerprint." });
    }
};


const deleteFingerprint = async (req, res) => {
    try {
        const { id } = req.params;

        const fingerprint = await db('fingerprints').where({ id }).first();
        if (!fingerprint) {
            return res.status(404).json({ error: "Fingerprint not found." });
        }

        await db('fingerprints').where({ id }).delete();

        res.status(200).json({ 
            message: "Fingerprint deleted successfully." 
        });
    } catch (error) {
        console.error("Delete Fingerprint Error:", error);
        res.status(500).json({ error: "Could not delete fingerprint." });
    }
};

module.exports = { 
    getFingerprints, 
    addFingerprint, 
    renameFingerprint, 
    deleteFingerprint 
};
*/