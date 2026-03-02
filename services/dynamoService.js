const { DynamoDBClient, ListTablesCommand, PutItemCommand, ScanCommand, CreateTableCommand, UpdateItemCommand } = require('@aws-sdk/client-dynamodb');

const TABLE_NAME = 'CPIS_Notes';
const CHATS_TABLE_NAME = 'CPIS_Chats';

const client = new DynamoDBClient({
    region: process.env.AWS_REGION || 'us-east-1',
});

/**
 * Validates Amazon DynamoDB integration by listing tables.
 * @returns {Promise<Object>} - DynamoDB health check data
 */
async function checkDynamoHealth() {
    try {
        const command = new ListTablesCommand({});
        const response = await client.send(command);
        return {
            status: "connected",
            tableCount: response.TableNames ? response.TableNames.length : 0,
            tables: response.TableNames || [],
            service: "Amazon DynamoDB"
        };
    } catch (error) {
        console.error("Error pinging DynamoDB:", error);
        return {
            status: "error",
            message: error.message,
            service: "Amazon DynamoDB"
        };
    }
}

/**
 * Ensures a specific table exists
 */
async function createTable(tableName) {
    try {
        const command = new CreateTableCommand({
            TableName: tableName,
            KeySchema: [{ AttributeName: 'id', KeyType: 'HASH' }],
            AttributeDefinitions: [{ AttributeName: 'id', AttributeType: 'S' }],
            BillingMode: 'PAY_PER_REQUEST'
        });
        await client.send(command);
        console.log(`Created DynamoDB table: ${tableName}`);
    } catch (error) {
        if (error.name !== 'ResourceInUseException') {
            console.error(`Error creating table ${tableName}:`, error);
        }
    }
}

// Ensure table exists on startup
createTable(TABLE_NAME);
createTable(CHATS_TABLE_NAME);

/**
 * Saves a new note to DynamoDB.
 * @param {Object} note - The note object to be stored.
 */
async function saveNote(note) {
    const id = Date.now().toString();
    const command = new PutItemCommand({
        TableName: TABLE_NAME,
        Item: {
            id: { S: id },
            title: { S: note.title || 'Learning Note' },
            content: { S: note.content || '' },
            timestamp: { S: new Date().toISOString() }
        }
    });
    await client.send(command);
    return { id, ...note };
}

/**
 * Retrieves all notes from DynamoDB.
 * @returns {Promise<Array>} - List of saved notes.
 */
async function getNotes() {
    const command = new ScanCommand({ TableName: TABLE_NAME });
    const response = await client.send(command);
    if (!response.Items) return [];

    return response.Items.map(item => ({
        id: item.id?.S,
        title: item.title?.S || 'Untitled',
        content: item.content?.S || '',
        timestamp: item.timestamp?.S || ''
    })).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

/**
 * Saves a chat session to DynamoDB. This overwrites if the ID already exists.
 * @param {Object} chat - The chat object (id, title, messages, isPinned)
 */
async function saveChat(chat) {
    const id = chat.id || Date.now().toString();
    const item = {
        id: { S: id },
        title: { S: chat.title || 'Conversation' },
        timestamp: { S: chat.timestamp || new Date().toISOString() },
        isPinned: { BOOL: chat.isPinned || false }
    };

    // Store messages as a JSON string to avoid complex nested DynamoDB attributes
    if (chat.messages) {
        item.messages = { S: JSON.stringify(chat.messages) };
    }

    const command = new PutItemCommand({
        TableName: CHATS_TABLE_NAME,
        Item: item
    });
    await client.send(command);
    return { id, ...chat };
}

/**
 * Retrieves all chats from DynamoDB.
 * @returns {Promise<Array>} - List of saved chats.
 */
async function getChats() {
    const command = new ScanCommand({ TableName: CHATS_TABLE_NAME });
    const response = await client.send(command);
    if (!response.Items) return [];

    return response.Items.map(item => {
        let messages = [];
        try {
            if (item.messages?.S) {
                messages = JSON.parse(item.messages.S);
            }
        } catch (e) { console.error("Could not parse messages JSON", e); }

        return {
            id: item.id?.S,
            title: item.title?.S || 'Conversation',
            messages: messages,
            timestamp: item.timestamp?.S || '',
            isPinned: item.isPinned?.BOOL || false
        };
    }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

/**
 * Pins or unpins a chat in DynamoDB
 * @param {string} id - The chat ID
 * @param {boolean} isPinned - Pin state
 */
async function pinChat(id, isPinned) {
    const command = new UpdateItemCommand({
        TableName: CHATS_TABLE_NAME,
        Key: { id: { S: String(id) } },
        UpdateExpression: 'SET isPinned = :p',
        ExpressionAttributeValues: {
            ':p': { BOOL: isPinned }
        },
        ReturnValues: 'ALL_NEW'
    });
    const response = await client.send(command);
    return response.Attributes;
}

/**
 * Computes learning analytics from CPIS_Chats data.
 */
async function getAnalytics() {
    const chats = await getChats();
    const totalChats = chats.length;
    let totalMessages = 0;
    const topicCounts = {};
    const dailyCounts = {};
    let pinnedCount = 0;

    const now = new Date();
    // Initialize last 7 days
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        dailyCounts[d.toISOString().split('T')[0]] = 0;
    }

    chats.forEach(chat => {
        const msgCount = chat.messages?.length || 0;
        totalMessages += msgCount;
        if (chat.isPinned) pinnedCount++;

        // Extract topic from first message
        const topic = chat.title?.split(' ').slice(0, 3).join(' ') || 'General';
        topicCounts[topic] = (topicCounts[topic] || 0) + msgCount;

        // Daily counts
        if (chat.timestamp) {
            const day = chat.timestamp.split('T')[0];
            if (dailyCounts[day] !== undefined) {
                dailyCounts[day] += msgCount;
            }
        }
    });

    // Sort topics by count
    const topTopics = Object.entries(topicCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, value]) => ({ name: name.substring(0, 20), value }));

    const dailyData = Object.entries(dailyCounts)
        .map(([date, messages]) => ({
            name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
            messages
        }));

    // Compute streak
    let streak = 0;
    const sortedDays = Object.entries(dailyCounts).sort((a, b) => b[0].localeCompare(a[0]));
    for (const [, count] of sortedDays) {
        if (count > 0) streak++;
        else break;
    }

    return { totalChats, totalMessages, pinnedCount, streak, dailyData, topTopics };
}

/**
 * Generates a share token for a chat and stores it.
 */
async function shareChat(id) {
    const token = Math.random().toString(36).substring(2, 10);
    const command = new UpdateItemCommand({
        TableName: CHATS_TABLE_NAME,
        Key: { id: { S: String(id) } },
        UpdateExpression: 'SET shareToken = :t',
        ExpressionAttributeValues: { ':t': { S: token } },
        ReturnValues: 'ALL_NEW'
    });
    await client.send(command);
    return token;
}

/**
 * Finds a chat by its share token.
 */
async function getChatByToken(token) {
    const chats = await getChats();
    // We need to also fetch the shareToken field
    const command = new ScanCommand({ TableName: CHATS_TABLE_NAME });
    const response = await client.send(command);
    if (!response.Items) return null;

    const match = response.Items.find(item => item.shareToken?.S === token);
    if (!match) return null;

    let messages = [];
    try { if (match.messages?.S) messages = JSON.parse(match.messages.S); } catch (e) { }

    return {
        id: match.id?.S,
        title: match.title?.S || 'Shared Conversation',
        messages,
        timestamp: match.timestamp?.S || '',
        isPinned: match.isPinned?.BOOL || false
    };
}

// ---- Flashcards ----
const FLASHCARDS_TABLE_NAME = 'CPIS_Flashcards';
createTable(FLASHCARDS_TABLE_NAME);

async function saveFlashcard(card) {
    const id = card.id || Date.now().toString() + Math.random().toString(36).substring(2, 6);
    const item = {
        id: { S: id },
        question: { S: card.question || '' },
        answer: { S: card.answer || '' },
        difficulty: { S: card.difficulty || 'new' },
        nextReview: { S: card.nextReview || new Date().toISOString() },
        interval: { N: String(card.interval || 1) },
        createdAt: { S: card.createdAt || new Date().toISOString() }
    };
    await client.send(new PutItemCommand({ TableName: FLASHCARDS_TABLE_NAME, Item: item }));
    return { id, ...card };
}

async function getFlashcards() {
    const command = new ScanCommand({ TableName: FLASHCARDS_TABLE_NAME });
    const response = await client.send(command);
    if (!response.Items) return [];
    return response.Items.map(item => ({
        id: item.id?.S,
        question: item.question?.S || '',
        answer: item.answer?.S || '',
        difficulty: item.difficulty?.S || 'new',
        nextReview: item.nextReview?.S || '',
        interval: parseInt(item.interval?.N || '1'),
        createdAt: item.createdAt?.S || ''
    })).sort((a, b) => new Date(a.nextReview) - new Date(b.nextReview));
}

async function updateFlashcard(id, updates) {
    let updateExpr = 'SET';
    const exprValues = {};
    const parts = [];

    if (updates.difficulty !== undefined) {
        parts.push(' difficulty = :d');
        exprValues[':d'] = { S: updates.difficulty };
    }
    if (updates.nextReview !== undefined) {
        parts.push(' nextReview = :n');
        exprValues[':n'] = { S: updates.nextReview };
    }
    if (updates.interval !== undefined) {
        parts.push(' #intv = :i');
        exprValues[':i'] = { N: String(updates.interval) };
    }

    const command = new UpdateItemCommand({
        TableName: FLASHCARDS_TABLE_NAME,
        Key: { id: { S: String(id) } },
        UpdateExpression: updateExpr + parts.join(','),
        ExpressionAttributeValues: exprValues,
        ...(updates.interval !== undefined ? { ExpressionAttributeNames: { '#intv': 'interval' } } : {}),
        ReturnValues: 'ALL_NEW'
    });
    await client.send(command);
    return { id, ...updates };
}

// ---- Quizzes ----
const QUIZZES_TABLE_NAME = 'CPIS_Quizzes';
createTable(QUIZZES_TABLE_NAME);

async function saveQuiz(quiz) {
    const id = quiz.id || Date.now().toString();
    const item = {
        id: { S: id },
        title: { S: quiz.title || 'Untitled Quiz' },
        source: { S: quiz.source || 'custom' },
        questions: { S: JSON.stringify(quiz.questions || []) },
        answers: { S: JSON.stringify(quiz.answers || {}) },
        score: { N: String(quiz.score ?? -1) },
        total: { N: String(quiz.total || 0) },
        status: { S: quiz.status || 'pending' },
        feedback: { S: quiz.feedback || '' },
        createdAt: { S: quiz.createdAt || new Date().toISOString() }
    };
    await client.send(new PutItemCommand({ TableName: QUIZZES_TABLE_NAME, Item: item }));
    return { id, ...quiz };
}

async function getQuizzes() {
    const command = new ScanCommand({ TableName: QUIZZES_TABLE_NAME });
    const response = await client.send(command);
    if (!response.Items) return [];
    return response.Items.map(item => {
        let questions = [];
        try { questions = JSON.parse(item.questions?.S || '[]'); } catch (e) { }
        let answers = {};
        try { answers = JSON.parse(item.answers?.S || '{}'); } catch (e) { }
        return {
            id: item.id?.S,
            title: item.title?.S || '',
            source: item.source?.S || '',
            questions,
            answers,
            score: parseInt(item.score?.N ?? '-1'),
            total: parseInt(item.total?.N || '0'),
            status: item.status?.S || 'pending',
            feedback: item.feedback?.S || '',
            createdAt: item.createdAt?.S || ''
        };
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function getQuiz(id) {
    const quizzes = await getQuizzes();
    return quizzes.find(q => q.id === id) || null;
}

async function submitQuiz(id, answers, score, total, feedback) {
    const command = new UpdateItemCommand({
        TableName: QUIZZES_TABLE_NAME,
        Key: { id: { S: String(id) } },
        UpdateExpression: 'SET #ans = :a, #sc = :s, #ttl = :t, #st = :st, #fb = :f',
        ExpressionAttributeValues: {
            ':a': { S: JSON.stringify(answers) },
            ':s': { N: String(score) },
            ':t': { N: String(total) },
            ':st': { S: 'completed' },
            ':f': { S: feedback || '' }
        },
        ExpressionAttributeNames: { '#st': 'status', '#ttl': 'total', '#ans': 'answers', '#sc': 'score', '#fb': 'feedback' },
        ReturnValues: 'ALL_NEW'
    });
    await client.send(command);
    return { id, score, total, status: 'completed' };
}

async function updateQuizStatus(id, status) {
    const command = new UpdateItemCommand({
        TableName: QUIZZES_TABLE_NAME,
        Key: { id: { S: String(id) } },
        UpdateExpression: 'SET #st = :s',
        ExpressionAttributeValues: { ':s': { S: status } },
        ExpressionAttributeNames: { '#st': 'status' },
        ReturnValues: 'ALL_NEW'
    });
    await client.send(command);
    return { id, status };
}

module.exports = {
    checkDynamoHealth,
    saveNote,
    getNotes,
    saveChat,
    getChats,
    pinChat,
    getAnalytics,
    shareChat,
    getChatByToken,
    saveFlashcard,
    getFlashcards,
    updateFlashcard,
    saveQuiz,
    getQuizzes,
    getQuiz,
    submitQuiz,
    updateQuizStatus
};
