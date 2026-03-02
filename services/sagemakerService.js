const { SageMakerClient, ListEndpointsCommand } = require('@aws-sdk/client-sagemaker');

const client = new SageMakerClient({
    region: process.env.AWS_REGION || 'us-east-1',
});

/**
 * Validates Amazon SageMaker integration by listing model endpoints.
 * @returns {Promise<Object>} - SageMaker health check data
 */
async function checkSageMakerHealth() {
    try {
        const command = new ListEndpointsCommand({
            MaxResults: 10
        });
        const response = await client.send(command);
        return {
            status: "connected",
            endpointCount: response.Endpoints ? response.Endpoints.length : 0,
            service: "Amazon SageMaker"
        };
    } catch (error) {
        console.error("Error pinging SageMaker:", error);
        // Sometimes users don't have SageMaker permissions on standard IAM, 
        // handle graceully so it doesn't crash the whole stack.
        return {
            status: "error",
            message: error.message,
            service: "Amazon SageMaker"
        };
    }
}

module.exports = {
    checkSageMakerHealth
};
