const { db } = require('../db/db');


const getSettings = async (req, res) => {
    try {
        const settings = await db('settings').first();
        res.status(200).json({
            message: "Settings fetched successfully",
            settings: {
                fingerprint: settings.fingerprint === 1,
                faceId: settings.faceId === 1
            }
        });
    } catch (error) {
        console.error("Get Settings Error:", error);
        res.status(500).json({ error: "Could not fetch settings." });
    }
};


const updateFingerprint = async (req, res) => {
    try {
        const { enabled } = req.body;

        if (typeof enabled !== 'boolean') {
            return res.status(400).json({ 
                error: "enabled field must be true or false." 
            });
        }

        await db('settings').update({ 
            fingerprint: enabled ? 1 : 0,
            updated_at: db.fn.now()
        });

        res.status(200).json({ 
            message: `Fingerprint ${enabled ? 'enabled' : 'disabled'} successfully`,
            fingerprint: enabled
        });
    } catch (error) {
        console.error("Fingerprint Update Error:", error);
        res.status(500).json({ error: "Could not update fingerprint setting." });
    }
};


const updateFaceId = async (req, res) => {
    try {
        const { enabled } = req.body;

        if (typeof enabled !== 'boolean') {
            return res.status(400).json({ 
                error: "enabled field must be true or false." 
            });
        }

        await db('settings').update({ 
            faceId: enabled ? 1 : 0,
            updated_at: db.fn.now()
        });

        res.status(200).json({ 
            message: `Face ID ${enabled ? 'enabled' : 'disabled'} successfully`,
            faceId: enabled
        });
    } catch (error) {
        console.error("Face ID Update Error:", error);
        res.status(500).json({ error: "Could not update Face ID setting." });
    }
};

module.exports = { getSettings, updateFingerprint, updateFaceId };