import { getAiResponse } from '../services/ai.service.js';

export const generateResponse = async (req, res) => {
    try {
        const { prompt, mode } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required in the request body." });
        }

        if (!mode || !['explain', 'mcq', 'summarize', 'improve'].includes(mode)) {
            return res.status(400).json({ error: "A valid mode is required ('explain', 'mcq', 'summarize', 'improve')." });
        }

        const aiResponse = await getAiResponse(prompt, mode);

        // Send the response format based on mode
        res.status(200).json({
            success: true,
            mode: mode,
            data: aiResponse
        });

    } catch (error) {
        console.error("Error in generateResponse controller:", error);
        res.status(500).json({
            success: false,
            error: "An error occurred while generating AI response.",
            details: error.message
        });
    }
};
