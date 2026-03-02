const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST /api/ai/chat - Generate text response
router.post('/chat', aiController.chat);

// POST /api/ai/tts - Generate audio response
router.post('/tts', aiController.tts);

// GET /api/ai/health/stack - Batch check all AWS integrations
router.get('/health/stack', aiController.getStackHealth);

// POST /api/ai/translate
router.post('/translate', aiController.translate);

// GET /api/ai/notes
router.get('/notes', aiController.getNotes);

// POST /api/ai/notes
router.post('/notes', aiController.saveNote);

// POST /api/ai/upload
router.post('/upload', aiController.upload);

// POST /api/ai/transcribe (Simulated Voice Input)
router.post('/transcribe', aiController.transcribe);

// GET /api/ai/chats
router.get('/chats', aiController.getChats);

// POST /api/ai/chats
router.post('/chats', aiController.saveChat);

// PUT /api/ai/chats/:id/pin
router.put('/chats/:id/pin', aiController.pinChat);

// POST /api/ai/vision (Image Analysis)
router.post('/vision', aiController.analyzeImage);

// GET /api/ai/analytics
router.get('/analytics', aiController.getAnalytics);

// POST /api/ai/chats/:id/share
router.post('/chats/:id/share', aiController.shareChat);

// GET /api/ai/shared/:token
router.get('/shared/:token', aiController.getSharedChat);

// POST /api/ai/flashcards/generate
router.post('/flashcards/generate', aiController.generateFlashcards);

// GET /api/ai/flashcards
router.get('/flashcards', aiController.getFlashcards);

// PUT /api/ai/flashcards/:id
router.put('/flashcards/:id', aiController.updateFlashcard);
// POST /api/ai/quiz/generate
router.post('/quiz/generate', aiController.generateQuiz);

// GET /api/ai/quiz
router.get('/quiz', aiController.getQuizzes);

// GET /api/ai/quiz/:id
router.get('/quiz/:id', aiController.getQuiz);

// POST /api/ai/quiz/:id/submit
router.post('/quiz/:id/submit', aiController.submitQuiz);

// PUT /api/ai/quiz/:id/status
router.put('/quiz/:id/status', aiController.updateQuizStatus);

module.exports = router;
