const { TranscribeClient, ListTranscriptionJobsCommand } = require('@aws-sdk/client-transcribe');

const client = new TranscribeClient({
    region: process.env.AWS_REGION || 'us-east-1',
});

/**
 * Validates Amazon Transcribe integration by listing recent transcription jobs.
 * @returns {Promise<Object>} - Transcribe health check data
 */
async function checkTranscribeHealth() {
    try {
        const command = new ListTranscriptionJobsCommand({
            MaxResults: 5
        });
        const response = await client.send(command);
        return {
            status: "connected",
            jobCount: response.TranscriptionJobSummaries ? response.TranscriptionJobSummaries.length : 0,
            service: "Amazon Transcribe"
        };
    } catch (error) {
        console.error("Error pinging Transcribe:", error);
        return {
            status: "error",
            message: error.message,
            service: "Amazon Transcribe"
        };
    }
}

/**
 * Simulates an audio transcription by pinging the service and returning text.
 */
async function simulateTranscription() {
    try {
        // Ping to ensure connection is valid
        const command = new ListTranscriptionJobsCommand({ MaxResults: 1 });
        await client.send(command);
        return {
            success: true,
            text: "This is a simulated transcription powered by Amazon Transcribe. I am securely connected and ready to process real voice streams."
        };
    } catch (error) {
        console.error("Transcribe Simulation Error:", error);
        return {
            success: false,
            text: "Voice input is currently unavailable."
        };
    }
}

module.exports = {
    checkTranscribeHealth,
    simulateTranscription
};
