/*
const { db } = require('../db/db');


const getFaceId = async (req, res) => {
    try {
        const faceId = await db('face_id').first();

        res.status(200).json({
            message: "Face ID status fetched",
            isEnrolled: !!faceId,
            faceId: faceId || null
        });
    } catch (error) {
        console.error("Get Face ID Error:", error);
        res.status(500).json({ error: "Could not fetch Face ID." });
    }
};


const enrollFaceId = async (req, res) => {
    try {
        const { unlock_preference } = req.body;

        
        const allowed = ['unlock_directly', 'stay_on_lock_screen'];
        if (!unlock_preference || !allowed.includes(unlock_preference)) {
            return res.status(400).json({ 
                error: "unlock_preference must be: 'unlock_directly' or 'stay_on_lock_screen'" 
            });
        }

        
        const existing = await db('face_id').first();
        if (existing) {
            return res.status(400).json({ 
                error: "Face ID is already enrolled. Delete first to re-enroll." 
            });
        }

        const [newId] = await db('face_id').insert({
            unlock_preference: unlock_preference
        });

        res.status(201).json({
            message: "Face ID enrolled successfully!",
            faceId: {
                id: newId,
                unlock_preference: unlock_preference
            }
        });
    } catch (error) {
        console.error("Enroll Face ID Error:", error);
        res.status(500).json({ error: "Could not enroll Face ID." });
    }
};


const deleteFaceId = async (req, res) => {
    try {
        const { id } = req.params;

        const faceId = await db('face_id').where({ id }).first();
        if (!faceId) {
            return res.status(404).json({ error: "Face ID not found." });
        }

        await db('face_id').where({ id }).delete();

        res.status(200).json({ 
            message: "Face ID deleted successfully." 
        });
    } catch (error) {
        console.error("Delete Face ID Error:", error);
        res.status(500).json({ error: "Could not delete Face ID." });
    }
};

module.exports = { getFaceId, enrollFaceId, deleteFaceId };
*/