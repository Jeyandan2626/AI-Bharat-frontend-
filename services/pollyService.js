const { PollyClient, SynthesizeSpeechCommand } = require('@aws-sdk/client-polly');
const { Readable } = require('stream');

const client = new PollyClient({
    region: process.env.AWS_REGION || 'us-east-1',
});

/**
 * Synthesizes text to a speech audio stream using Amazon Polly.
 * @param {string} text - The text to synthesize.
 * @returns {Promise<Readable>} - Node.js readable stream of the audio data.
 */
async function generateSpeechAudio(text) {
    // using Ruth for a highly realistic, emotional, and human-like US English voice. 
    // Other options: Matthew (Generative), Stephen (Generative). 
    const params = {
        Text: text,
        OutputFormat: 'mp3',
        VoiceId: 'Ruth',
        Engine: 'generative',
        LanguageCode: 'en-US'
    };

    const command = new SynthesizeSpeechCommand(params);

    try {
        const response = await client.send(command);

        // response.AudioStream is a web-stream in aws-sdk v3.
        // We convert it to a Node readable stream for Express res.pipe()
        return Readable.from(response.AudioStream);
    } catch (error) {
        console.error("Error invoking Polly:", error);
        throw error;
    }
}

module.exports = {
    generateSpeechAudio
};
