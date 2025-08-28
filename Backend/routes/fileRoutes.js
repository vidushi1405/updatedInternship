const express = require('express');
const router = express.Router();

// ✅ FIXED: Destructure the 'protect' function from the middleware file
const { protect } = require('../middleware/authMiddleware');

const { uploadFile, getFileHistory, deleteFile, getAiSummary } = require('../controllers/excelController');
const upload = require('../middleware/uploadMiddleware');

// Defines the endpoint for uploading a file.
// ✅ FIXED: Use the 'protect' function directly
router.post('/upload', protect, upload.single('file'), uploadFile);

// Defines the endpoint for fetching the logged-in user's file upload history.
// ✅ FIXED: Use the 'protect' function directly
router.get('/history', protect, getFileHistory);

// Defines the endpoint for deleting a specific file by its ID.
// ✅ FIXED: Use the 'protect' function directly
router.delete('/history/:id', protect, deleteFile);

// This is the new endpoint for the AI Summary feature.
// ✅ FIXED: Use the 'protect' function directly
router.post('/summary', protect, getAiSummary);

module.exports = router;