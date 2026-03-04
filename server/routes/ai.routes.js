import express from 'express';
import { generateResponse } from '../controllers/ai.controller.js';

const router = express.Router();

// POST /api/ai/generate
router.post('/generate', generateResponse);

export default router;
