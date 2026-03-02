const bedrockService = require('../services/bedrockService');
const pollyService = require('../services/pollyService');
const s3Service = require('../services/s3Service');
const dynamoService = require('../services/dynamoService');
const lambdaService = require('../services/lambdaService');
const apigatewayService = require('../services/apigatewayService');
const translateService = require('../services/translateService');
const transcribeService = require('../services/transcribeService');
const sagemakerService = require('../services/sagemakerService');

exports.chat = async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Feature: in the future, we will prepend the 'history' array context to the prompt for RAG
        const prompt = message;

        const responseText = await bedrockService.generateMentorResponse(prompt);

        res.json({ reply: responseText });
    } catch (error) {
        console.error("AI Chat Error:", error);
        res.status(500).json({ error: 'Failed to generate AI response' });
    }
};

exports.tts = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'Text to synthesize is required' });
        }

        const audioStream = await pollyService.generateSpeechAudio(text);

        res.set({
            'Content-Type': 'audio/mpeg',
            'Transfer-Encoding': 'chunked'
        });

        audioStream.pipe(res);
    } catch (error) {
        console.error("AI TTS Error:", error);
        res.status(500).json({ error: 'Failed to generate speech audio' });
    }
};

exports.getStackHealth = async (req, res) => {
    try {
        const [
            s3,
            dynamodb,
            lambda,
            apigateway,
            translate,
            transcribe,
            sagemaker
        ] = await Promise.all([
            s3Service.checkSHealth(),
            dynamoService.checkDynamoHealth(),
            lambdaService.checkLambdaHealth(),
            apigatewayService.checkApiGatewayHealth(),
            translateService.checkTranslateHealth(),
            transcribeService.checkTranscribeHealth(),
            sagemakerService.checkSageMakerHealth()
        ]);

        const totalConnected = [s3, dynamodb, lambda, apigateway, translate, transcribe, sagemaker]
            .filter(service => service.status === 'connected').length;

        res.json({
            overallStatus: totalConnected === 7 ? 'healthy' : 'degraded',
            totalServicesChecked: 7,
            totalServicesConnected: totalConnected,
            results: {
                s3,
                dynamodb,
                lambda,
                apigateway,
                translate,
                transcribe,
                sagemaker
            }
        });
    } catch (error) {
        console.error("Stack Health Check Error:", error);
        res.status(500).json({ error: 'Failed to perform stack health check' });
    }
};

exports.translate = async (req, res) => {
    try {
        const { text, targetLang } = req.body;
        if (!text) return res.status(400).json({ error: "Text is required" });

        // If a specific target language is provided, translate to that only
        if (targetLang) {
            const translated = await translateService.doTranslation(text, 'auto', targetLang);
            res.json({ reply: translated, result: translated });
        } else {
            // Translate to multiple languages concurrently to match previous prompt behavior
            const [ta, te, hi] = await Promise.all([
                translateService.doTranslation(text, 'auto', 'ta'),
                translateService.doTranslation(text, 'auto', 'te'),
                translateService.doTranslation(text, 'auto', 'hi')
            ]);
            const result = `**Tamil:** ${ta}\n\n**Telugu:** ${te}\n\n**Hindi:** ${hi}`;
            res.json({ reply: result });
        }
    } catch (error) {
        console.error("Translate Error:", error);
        res.status(500).json({ error: 'Failed to perform translations' });
    }
};

exports.saveNote = async (req, res) => {
    try {
        const note = req.body;
        if (!note.content) return res.status(400).json({ error: "Content is required" });
        const result = await dynamoService.saveNote(note);
        res.json({ success: true, note: result });
    } catch (error) {
        console.error("Save Note Error:", error);
        res.status(500).json({ error: 'Failed to save note' });
    }
};

exports.getNotes = async (req, res) => {
    try {
        const notes = await dynamoService.getNotes();
        res.json({ notes });
    } catch (error) {
        console.error("Get Notes Error:", error);
        res.status(500).json({ error: 'Failed to get notes' });
    }
};

exports.upload = async (req, res) => {
    try {
        const { filename, content } = req.body;
        if (!filename) return res.status(400).json({ error: "Filename is required" });
        const result = await s3Service.uploadDiagnostic(filename, content || "Empty payload");
        res.json(result);
    } catch (error) {
        console.error("Upload Error:", error);
        res.status(500).json({ error: 'Failed to upload diagnostic file' });
    }
};

exports.transcribe = async (req, res) => {
    try {
        // Note: Real transcription requires S3 audio URIs or streaming.
        // We simulate it here by pinging the transcribe service.
        const transcribeService = require('../services/transcribeService');
        const result = await transcribeService.simulateTranscription();
        res.json(result);
    } catch (error) {
        console.error("Transcribe Error:", error);
        res.status(500).json({ error: 'Failed to simulate transcription' });
    }
};

exports.saveChat = async (req, res) => {
    try {
        const chat = req.body;
        if (!chat) return res.status(400).json({ error: "Chat object is required" });
        const result = await dynamoService.saveChat(chat);
        res.json({ success: true, chat: result });
    } catch (error) {
        console.error("Save Chat Error:", error);
        res.status(500).json({ error: 'Failed to save chat' });
    }
};

exports.getChats = async (req, res) => {
    try {
        const chats = await dynamoService.getChats();
        res.json({ chats });
    } catch (error) {
        console.error("Get Chats Error:", error);
        res.status(500).json({ error: 'Failed to get chats' });
    }
};

exports.pinChat = async (req, res) => {
    try {
        const { id } = req.params;
        const { isPinned } = req.body;
        if (!id) return res.status(400).json({ error: "Chat ID is required" });
        const result = await dynamoService.pinChat(id, isPinned);
        res.json({ success: true, pinnedState: isPinned });
    } catch (error) {
        console.error("Pin Chat Error:", error);
        res.status(500).json({ error: 'Failed to pin chat' });
    }
};

exports.analyzeImage = async (req, res) => {
    try {
        const { image, prompt, mediaType } = req.body;
        if (!image) return res.status(400).json({ error: "Image data is required" });
        const analysis = await bedrockService.analyzeImage(image, prompt || 'Analyze this image in detail.', mediaType || 'image/png');
        res.json({ reply: analysis });
    } catch (error) {
        console.error("Vision Analysis Error:", error);
        res.status(500).json({ error: 'Failed to analyze image' });
    }
};

exports.getAnalytics = async (req, res) => {
    try {
        const analytics = await dynamoService.getAnalytics();
        res.json(analytics);
    } catch (error) {
        console.error("Analytics Error:", error);
        res.status(500).json({ error: 'Failed to get analytics' });
    }
};

exports.shareChat = async (req, res) => {
    try {
        const { id } = req.params;
        const token = await dynamoService.shareChat(id);
        res.json({ success: true, token });
    } catch (error) {
        console.error("Share Chat Error:", error);
        res.status(500).json({ error: 'Failed to share chat' });
    }
};

exports.getSharedChat = async (req, res) => {
    try {
        const { token } = req.params;
        const chat = await dynamoService.getChatByToken(token);
        if (!chat) return res.status(404).json({ error: 'Shared chat not found' });
        res.json({ chat });
    } catch (error) {
        console.error("Get Shared Chat Error:", error);
        res.status(500).json({ error: 'Failed to get shared chat' });
    }
};

exports.generateFlashcards = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ error: "Text content is required" });

        const prompt = `Generate exactly 5 flashcards from the following conversation/text. Return ONLY a valid JSON array with objects having "question" and "answer" fields. No markdown, no explanation, just the JSON array:\n\n${text}`;
        const raw = await bedrockService.generateMentorResponse(prompt);

        // Parse JSON from response
        let cards = [];
        try {
            const jsonMatch = raw.match(/\[[\s\S]*\]/);
            if (jsonMatch) cards = JSON.parse(jsonMatch[0]);
        } catch (e) {
            console.error("Failed to parse flashcard JSON:", e);
            cards = [{ question: "What was discussed?", answer: text.substring(0, 200) }];
        }

        // Save each card to DynamoDB
        const saved = [];
        for (const card of cards.slice(0, 5)) {
            const result = await dynamoService.saveFlashcard(card);
            saved.push(result);
        }

        res.json({ success: true, flashcards: saved });
    } catch (error) {
        console.error("Generate Flashcards Error:", error);
        res.status(500).json({ error: 'Failed to generate flashcards' });
    }
};

exports.getFlashcards = async (req, res) => {
    try {
        const flashcards = await dynamoService.getFlashcards();
        res.json({ flashcards });
    } catch (error) {
        console.error("Get Flashcards Error:", error);
        res.status(500).json({ error: 'Failed to get flashcards' });
    }
};

exports.updateFlashcard = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const result = await dynamoService.updateFlashcard(id, updates);
        res.json({ success: true, flashcard: result });
    } catch (error) {
        console.error("Update Flashcard Error:", error);
        res.status(500).json({ error: 'Failed to update flashcard' });
    }
};

exports.generateQuiz = async (req, res) => {
    try {
        const { source, topic } = req.body;
        let context = '';
        let title = '';

        if (source === 'history') {
            const chats = await dynamoService.getChats();
            context = chats.slice(0, 5).map(c => c.title + ': ' + (c.messages?.map(m => m.content).join(' ') || '')).join('\n\n');
            title = 'Quiz from Chat History';
        } else if (source === 'notes') {
            const notes = await dynamoService.getNotes();
            context = notes.map(n => (n.title || '') + ': ' + (n.content || '')).join('\n\n');
            title = 'Quiz from Saved Notes';
        } else {
            context = topic || 'General programming knowledge';
            title = `Quiz: ${topic || 'General Programming'}`;
        }

        const prompt = `Generate exactly 10 multiple-choice quiz questions based on the following context. Each question must have exactly 4 options labeled A, B, C, D and one correct answer.

Return ONLY a valid JSON array. Each object must have these exact fields:
- "question": the question text
- "options": object with keys "A", "B", "C", "D" and their text values
- "correct": the correct letter (A, B, C, or D)
- "explanation": brief explanation of why the answer is correct

Context:
${context.substring(0, 3000)}`;

        const raw = await bedrockService.generateMentorResponse(prompt);

        let questions = [];
        try {
            const jsonMatch = raw.match(/\[[\s\S]*\]/);
            if (jsonMatch) questions = JSON.parse(jsonMatch[0]);
        } catch (e) {
            console.error("Failed to parse quiz JSON:", e);
            questions = [{
                question: "What is the primary purpose of version control?",
                options: { A: "To track changes", B: "To compile code", C: "To deploy apps", D: "To design UI" },
                correct: "A",
                explanation: "Version control tracks changes to files over time."
            }];
        }

        questions = questions.slice(0, 10);

        const quiz = await dynamoService.saveQuiz({
            title,
            source: source || 'custom',
            questions,
            total: questions.length,
            status: 'pending'
        });

        res.json({ success: true, quiz });
    } catch (error) {
        console.error("Generate Quiz Error:", error);
        res.status(500).json({ error: 'Failed to generate quiz' });
    }
};

exports.getQuizzes = async (req, res) => {
    try {
        const quizzes = await dynamoService.getQuizzes();
        res.json({ quizzes });
    } catch (error) {
        console.error("Get Quizzes Error:", error);
        res.status(500).json({ error: 'Failed to get quizzes' });
    }
};

exports.getQuiz = async (req, res) => {
    try {
        const quiz = await dynamoService.getQuiz(req.params.id);
        if (!quiz) return res.status(404).json({ error: 'Quiz not found' });
        res.json({ quiz });
    } catch (error) {
        console.error("Get Quiz Error:", error);
        res.status(500).json({ error: 'Failed to get quiz' });
    }
};

exports.submitQuiz = async (req, res) => {
    try {
        const { id } = req.params;
        const { answers } = req.body;

        const quiz = await dynamoService.getQuiz(id);
        if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

        // Grade the quiz — convert keys to strings for reliable comparison
        let score = 0;
        const questions = quiz.questions || [];
        const total = questions.length || 1;
        const safeAnswers = answers || {};

        questions.forEach((q, i) => {
            const userAnswer = safeAnswers[String(i)] || safeAnswers[i];
            if (userAnswer && userAnswer === q.correct) {
                score++;
            }
        });

        // Safe percentage calculation
        const pct = total > 0 ? Math.round((score / total) * 100) : 0;

        // Get AI feedback
        let feedback = '';
        try {
            feedback = await bedrockService.generateMentorResponse(
                `The student scored ${score}/${total} (${pct}%) on a quiz about "${quiz.title}". Give a brief 2-3 sentence motivational feedback and suggest what to study next. Be encouraging.`
            );
        } catch (e) {
            feedback = `You scored ${score}/${total} (${pct}%). Keep practicing!`;
        }

        const result = await dynamoService.submitQuiz(id, safeAnswers, score, total, feedback);
        res.json({ success: true, score, total, percentage: pct, feedback, result });
    } catch (error) {
        console.error("Submit Quiz Error:", error);
        res.status(500).json({ error: 'Failed to submit quiz' });
    }
};

exports.updateQuizStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const result = await dynamoService.updateQuizStatus(id, status);
        res.json({ success: true, result });
    } catch (error) {
        console.error("Update Quiz Status Error:", error);
        res.status(500).json({ error: 'Failed to update quiz status' });
    }
};
