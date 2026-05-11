const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { initDb } = require('./db/db');
const authRoutes = require('./routes/auth'); 
const itemRoutes = require('./routes/items'); 
const settingsRoutes = require('./routes/settings'); 
// const fingerprintRoutes = require('./routes/fingerprint');     
// const faceIdRoutes = require('./routes/faceId');      

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

initDb();

app.use('/api/auth', authRoutes); 
app.use('/api/items', itemRoutes);            
app.use('/api/settings', settingsRoutes);            
// app.use('/api/fingerprint', fingerprintRoutes);            
// app.use('/api/faceid', faceIdRoutes);                 

app.get('/', (req, res) => {
    res.send('Backend is running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});