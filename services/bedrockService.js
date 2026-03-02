const { BedrockRuntimeClient, ConverseCommand } = require('@aws-sdk/client-bedrock-runtime');

const client = new BedrockRuntimeClient({
    region: process.env.AWS_REGION || 'us-east-1',
});

/**
 * Invokes Amazon Bedrock API for the AI Mentor.
 * @param {string} prompt - The user prompt/conversation text.
 * @returns {Promise<string>} - The text response from Bedrock.
 */
async function generateMentorResponse(prompt) {
    const modelId = "meta.llama3-70b-instruct-v1:0";

    const systemPrompt = [{
        text: "You are the CPIS AI Mentor. You provide helpful, clear, and concise programming explanations."
    }];

    const messages = [
        {
            role: "user",
            content: [{ text: prompt }]
        }
    ];

    const command = new ConverseCommand({
        modelId,
        messages,
        system: systemPrompt,
        inferenceConfig: {
            maxTokens: 1024,
            temperature: 0.7,
        }
    });

    try {
        const data = await client.send(command);
        return data.output.message.content[0].text;
    } catch (error) {
        console.error("Error invoking Bedrock:", error);
        throw error;
    }
}

/**
 * Analyzes an image using Bedrock multimodal ConverseCommand.
 * @param {string} base64Image - Base64-encoded image data.
 * @param {string} prompt - The user prompt about the image.
 * @param {string} mediaType - MIME type (e.g. 'image/png').
 * @returns {Promise<string>} - The analysis text from Bedrock.
 */
async function analyzeImage(base64Image, prompt = 'Analyze this image in detail.', mediaType = 'image/png') {
    const modelId = "meta.llama3-70b-instruct-v1:0";

    const systemPrompt = [{
        text: "You are the CPIS AI Mentor with vision capabilities. Analyze images, screenshots, diagrams, and code snippets. Provide detailed, helpful explanations."
    }];

    const messages = [{
        role: "user",
        content: [
            {
                image: {
                    format: mediaType.split('/')[1] || 'png',
                    source: { bytes: Buffer.from(base64Image, 'base64') }
                }
            },
            { text: prompt }
        ]
    }];

    const command = new ConverseCommand({
        modelId,
        messages,
        system: systemPrompt,
        inferenceConfig: { maxTokens: 1024, temperature: 0.7 }
    });

    try {
        const data = await client.send(command);
        return data.output.message.content[0].text;
    } catch (error) {
        console.error("Error invoking Bedrock Vision:", error);
        // Fallback: use text-only analysis if vision not supported by this model
        if (error.name === 'ValidationException') {
            return generateMentorResponse(`The user uploaded an image and asked: "${prompt}". Please provide a helpful response explaining that image analysis requires a vision-capable model, and offer to help with any text-based questions about their code or diagram.`);
        }
        throw error;
    }
}

module.exports = {
    generateMentorResponse,
    analyzeImage
};
