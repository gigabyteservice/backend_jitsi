const admin = require('firebase-admin');

/**
 * Send push notification to specific device tokens
 * @param {Object} req - Express request object
 * @param {Object} req.body - Request body
 * @param {string|string[]} req.body.tokens - FCM token(s) of the device(s)
 * @param {Object} req.body.notification - Notification object
 * @param {string} req.body.notification.title - Notification title
 * @param {string} req.body.notification.body - Notification body
 * @param {Object} req.body.data - Additional data to send with the notification
 * @param {Object} res - Express response object
 */
exports.sendNotification = async (req, res) => {
  try {
    const { tokens, notification, data } = req.body;

    if (!tokens || !notification) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required parameters: tokens and notification are required' 
      });
    }

  
    const message = {
      notification: {
        title: notification.title || 'Notification',
        body: notification.body || '',
        // Optional image URL
        imageUrl: notification.imageUrl || null,
      },
      data: data || {},
      token:tokens,
      // Android specific options
      android: {
        priority: 'high',
        notification: {
          clickAction: null,
          sound: 'default',
          channelId: 'high_importance_channel',
        },
      },
      // iOS specific options
      apns: {
        payload: {
          aps: {
            contentAvailable: true,
            badge: 1,
            sound: 'default',
          },
        },
      },
    };

    const response = await admin.messaging().send(message);
    
    return res.status(200).json({
      success: true,
      message: 'Notifications sent successfully',
      results: {
        successCount: response.successCount,
        failureCount: response.failureCount,
        responses: response.responses,
      },
    });
  } catch (error) {
    console.error('Error sending notification:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send notifications',
      error: error.message,
    });
  }
};

/**
 * Send push notification to a topic
 * @param {Object} req - Express request object
 * @param {Object} req.body - Request body
 * @param {string} req.body.topic - Topic to send notification to
 * @param {Object} req.body.notification - Notification object
 * @param {string} req.body.notification.title - Notification title
 * @param {string} req.body.notification.body - Notification body
 * @param {Object} req.body.data - Additional data to send with the notification
 * @param {Object} res - Express response object
 */
exports.sendNotificationToTopic = async (req, res) => {
  try {
    const { topic, notification, data } = req.body;

    if (!topic || !notification) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required parameters: topic and notification are required' 
      });
    }

    const message = {
      notification: {
        title: notification.title || 'Notification',
        body: notification.body || '',
        imageUrl: notification.imageUrl || null,
      },
      data: data || {},
      topic: topic,
      android: {
        priority: 'high',
      },
      apns: {
        payload: {
          aps: {
            contentAvailable: true,
            badge: 1,
            sound: 'default',
          },
        },
      },
    };

    const response = await admin.messaging().send(message);
    
    return res.status(200).json({
      success: true,
      message: 'Notification to topic sent successfully',
      messageId: response,
    });
  } catch (error) {
    console.error('Error sending notification to topic:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send notification to topic',
      error: error.message,
    });
  }
};

/**
 * Send silent push notification (no visible alerts)
 * @param {Object} req - Express request object
 * @param {Object} req.body - Request body
 * @param {string|string[]} req.body.tokens - FCM token(s) of the device(s)
 * @param {Object} req.body.data - Data payload to trigger background processing
 * @param {Object} res - Express response object
 */
exports.sendSilentNotification = async (req, res) => {
  try {
    const { tokens, data } = req.body;

    if (!tokens || !data) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required parameters: tokens and data are required' 
      });
    }

    // Silent notification - data only, no visible alert
    const message = {
      data: data,
      tokens: Array.isArray(tokens) ? tokens : [tokens],
      // iOS specific settings for silent push
      apns: {
        headers: {
          "apns-priority": "5", // Lower priority for background messages
          "apns-push-type": "background"
        },
        payload: {
          aps: {
            "content-available": 1, // This is key for silent notifications
            "badge": 0
          },
        },
      },
      // Android specific settings
      android: {
        priority: "normal", // Lower priority
        ttl: 3600 * 1000, // 1 hour in milliseconds
        direct_boot_ok: true
      }
    };

    const response = await admin.messaging().sendEach(message.tokens.map(token => ({
      ...message,
      token,
      tokens: undefined
    })));
    
    return res.status(200).json({
      success: true,
      message: 'Silent notifications sent successfully',
      results: {
        successCount: response.successCount,
        failureCount: response.failureCount,
        responses: response.responses,
      },
    });
  } catch (error) {
    console.error('Error sending silent notification:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send silent notifications',
      error: error.message,
    });
  }
}; 