import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import aiRoutes from './routes/ai.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/ai', aiRoutes);

// Optional: Basic MongoDB Connection (MERN requirement check)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ai-student-assistant';
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB. Note: Models are optional for this assignment unless requested.'))
    .catch((err) => console.log('MongoDB connection error (Ignored if no DB running locally):', err));

app.get('/', (req, res) => {
    res.send('AI Student Assistant API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
