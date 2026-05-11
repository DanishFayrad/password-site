const { db } = require('../db/db');

const getAllItems = async (req, res) => {
    try {
        const items = await db('items')
            .select('id', 'type', 'title', 'data', 'is_favorite', 'created_at')
            .orderBy('created_at', 'desc');
        const parsedItems = items.map(item => ({
            ...item,
            data: JSON.parse(item.data)
        }));
        res.status(200).json({ message: "Items fetched successfully", items: parsedItems });
    } catch (error) {
        res.status(500).json({ error: "Could not fetch items." });
    }
};

const searchItems = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q || q.trim() === '') {
            return res.status(400).json({ error: "Search query is required." });
        }
        const items = await db('items')
            .where('title', 'like', `%${q}%`)
            .orWhere('data', 'like', `%${q}%`)
            .orderBy('created_at', 'desc');
        const parsedItems = items.map(item => ({
            ...item,
            data: JSON.parse(item.data)
        }));
        res.status(200).json({ message: "Search results fetched", items: parsedItems });
    } catch (error) {
        res.status(500).json({ error: "Search failed." });
    }
};

const addItem = async (req, res) => {
    try {
        const { type, title, data } = req.body;

        
        if (!type || !title || !data) {
            return res.status(400).json({
                error: "type, title, and data are required."
            });
        }

        const allowedTypes = ['login', 'card', 'note', 'identity'];
        if (!allowedTypes.includes(type)) {
            return res.status(400).json({
                error: "Invalid type. Allowed: login, card, note, identity"
            });
        }

        
        if (type === 'login') {
            if (!data.username || !data.password || !data.url) {
                return res.status(400).json({
                    error: "Login requires: username, password, url"
                });
            }
        }

        
        
        if (type === 'card') {
            if (!data.cardHolderName || !data.cardNumber ||
                !data.cardType || !data.expiry ||
                !data.pin || !data.postalCode) {
                return res.status(400).json({
                    error: "Card requires: cardHolderName, cardNumber, cardType, expiry, pin, postalCode"
                });
            }
            
            const cardNum = data.cardNumber.replace(/\s/g, '');
            if (cardNum.length !== 16 || isNaN(cardNum)) {
                return res.status(400).json({
                    error: "Card number must be 16 digits."
                });
            }
            
            const expiryRegex = /^\d{2}\s*\/\s*\d{2}\s*-\s*\d{3,4}$/;
            if (!expiryRegex.test(data.expiry)) {
                return res.status(400).json({
                    error: "Expiry format must be: MM / YY - CVV (e.g. 12 / 25 - 123)"
                });
            }
        }

        
        if (type === 'note') {
            if (!data.content) {
                return res.status(400).json({
                    error: "Note requires: content"
                });
            }
            if (data.content.length > 1000) {
                return res.status(400).json({
                    error: "Note content cannot exceed 1000 characters."
                });
            }
        }

        
        if (type === 'identity') {
            if (!data.firstName || !data.lastName) {
                return res.status(400).json({
                    error: "Identity requires at least: firstName, lastName"
                });
            }
            if (data.email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(data.email)) {
                    return res.status(400).json({
                        error: "Please enter a valid email address."
                    });
                }
            }
            if (data.cellPhone) {
                const phoneRegex = /^[0-9+\-\s]{7,15}$/;
                if (!phoneRegex.test(data.cellPhone)) {
                    return res.status(400).json({
                        error: "Please enter a valid cell phone number."
                    });
                }
            }
            if (data.birthDate) {
                const date = new Date(data.birthDate);
                if (isNaN(date.getTime())) {
                    return res.status(400).json({
                        error: "Please enter a valid birth date."
                    });
                }
            }
        }

        const [newId] = await db('items').insert({
            type,
            title,
            data: JSON.stringify(data),
            is_favorite: 0
        });

        res.status(201).json({
            message: "Item added successfully!",
            itemId: newId
        });

    } catch (error) {
        console.error("Add Item Error:", error);
        res.status(500).json({ error: "Could not add item." });
    }
};

const toggleFavorite = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await db('items').where({ id }).first();
        if (!item) return res.status(404).json({ error: "Item not found." });
        const newValue = item.is_favorite === 1 ? 0 : 1;
        await db('items').where({ id }).update({ is_favorite: newValue });
        res.status(200).json({
            message: `Item ${newValue === 1 ? 'added to' : 'removed from'} favorites`,
            is_favorite: newValue
        });
    } catch (error) {
        res.status(500).json({ error: "Could not update favorite status." });
    }
};

const deleteItem = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await db('items').where({ id }).first();
        if (!item) return res.status(404).json({ error: "Item not found." });
        await db('items').where({ id }).delete();
        res.status(200).json({ message: "Item deleted successfully." });
    } catch (error) {
        res.status(500).json({ error: "Could not delete item." });
    }
};

const getItemsByType = async (req, res) => {
    try {
        const { type } = req.params;
        const items = await db('items').where({ type }).orderBy('created_at', 'desc');
        const parsedItems = items.map(item => ({
            ...item,
            data: JSON.parse(item.data)
        }));
        res.status(200).json({ message: `${type} items fetched`, items: parsedItems });
    } catch (error) {
        res.status(500).json({ error: "Could not filter items." });
    }
};

const getFavoriteItems = async (req, res) => {
    try {
        const items = await db('items').where({ is_favorite: 1 }).orderBy('created_at', 'desc');
        const parsedItems = items.map(item => ({
            ...item,
            data: JSON.parse(item.data)
        }));
        res.status(200).json({ message: "Favorite items fetched", items: parsedItems });
    } catch (error) {
        res.status(500).json({ error: "Could not fetch favorites." });
    }
};

const getItemById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await db('items').where({ id }).first();
        if (!item) return res.status(404).json({ error: "Item not found." });
        res.status(200).json({
            message: "Item fetched successfully",
            item: { ...item, data: JSON.parse(item.data) }
        });
    } catch (error) {
        res.status(500).json({ error: "Could not fetch item." });
    }
};

const updateItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, data } = req.body;
        const item = await db('items').where({ id }).first();
        if (!item) return res.status(404).json({ error: "Item not found." });
        await db('items').where({ id }).update({
            title: title,
            data: JSON.stringify(data)
        });
        res.status(200).json({ message: "Item updated successfully!" });
    } catch (error) {
        res.status(500).json({ error: "Could not update item." });
    }
};

const generatePassword = async (req, res) => {
    try {
        const {
            length = 12,
            uppercase = true,
            lowercase = true,
            numbers = true,
            symbols = false
        } = req.body;

        let chars = '';
        if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
        if (numbers) chars += '0123456789';
        if (symbols) chars += '!@#$%^&*()_+-=[]{}';

        if (chars === '') {
            return res.status(400).json({ error: "Select at least one character type." });
        }

        let password = '';
        for (let i = 0; i < length; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        res.status(200).json({ message: "Password generated!", password });
    } catch (error) {
        res.status(500).json({ error: "Could not generate password." });
    }
};


module.exports = {
    getAllItems,
    searchItems,
    addItem,
    toggleFavorite,
    deleteItem,
    getItemsByType,
    getFavoriteItems,
    getItemById,
    updateItem,
    generatePassword
};