const express = require('express');
const router = express.Router();
const { sendNotification, sendNotificationToTopic, sendSilentNotification } = require('../controllers/notificationController');

// Send notification to specific device tokens
router.post('/send', sendNotification);

// Send notification to a topic
router.post('/send-to-topic', sendNotificationToTopic);

// Send silent notification (background processing)
router.post('/send-silent', sendSilentNotification);

module.exports = router; 