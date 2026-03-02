const { TranslateClient, TranslateTextCommand } = require('@aws-sdk/client-translate');

const client = new TranslateClient({
    region: process.env.AWS_REGION || 'us-east-1',
});

/**
 * Validates Amazon Translate integration by performing a basic translation test.
 * @returns {Promise<Object>} - Translate health check data
 */
async function checkTranslateHealth() {
    try {
        const command = new TranslateTextCommand({
            Text: "Hello, world",
            SourceLanguageCode: "en",
            TargetLanguageCode: "es"
        });
        const response = await client.send(command);
        return {
            status: "connected",
            testTranslation: response.TranslatedText, // Expect "Hola, mundo"
            service: "Amazon Translate"
        };
    } catch (error) {
        console.error("Error pinging Translate:", error);
        return {
            status: "error",
            message: error.message,
            service: "Amazon Translate"
        };
    }
}

/**
 * Performs translation on the provided text using Amazon Translate.
 * @param {string} text - The source text.
 * @param {string} sourceCode - Source language code.
 * @param {string} targetCode - Target language code.
 * @returns {Promise<string>} - The translated text.
 */
async function doTranslation(text, sourceCode = 'en', targetCode = 'es') {
    try {
        const command = new TranslateTextCommand({
            Text: text,
            SourceLanguageCode: sourceCode,
            TargetLanguageCode: targetCode
        });
        const response = await client.send(command);
        return response.TranslatedText;
    } catch (error) {
        console.error("Error performing Translation:", error);
        throw error;
    }
}

module.exports = {
    checkTranslateHealth,
    doTranslation
};
