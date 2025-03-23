# Firebase Push Notification Server

A Node.js server built with Express to send Firebase Cloud Messaging (FCM) push notifications to mobile devices.

## Features

- Send notifications to one or multiple device tokens
- Send notifications to FCM topics
- Support for Android and iOS platforms
- Customizable notification payload

## Setup

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Set up Firebase credentials using one of these methods:
   - Create a `.env` file based on the `.env.example`
   - Place your Firebase service account JSON file in the `config` directory as `firebase-service-account.json`

### Generating Firebase Admin SDK Credentials

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings > Service accounts
4. Click "Generate new private key"
5. Save the JSON file securely

If using environment variables, encode the JSON file to Base64:
```bash
cat your-service-account-file.json | base64
```
Then add the encoded string to your `.env` file as `FIREBASE_SERVICE_ACCOUNT`.

## Running the Server

```
node index.js
```

Or add a start script to package.json:
```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

Then run:
```
npm start
```

## API Endpoints

### Send Notification to Specific Devices

```
POST /api/notifications/send
```

Request Body:
```json
{
  "tokens": ["device_token_1", "device_token_2"],
  "notification": {
    "title": "Notification Title",
    "body": "Notification Body",
    "imageUrl": "https://example.com/image.jpg" 
  },
  "data": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

### Send Notification to a Topic

```
POST /api/notifications/send-to-topic
```

Request Body:
```json
{
  "topic": "news",
  "notification": {
    "title": "News Update",
    "body": "Check out the latest news"
  },
  "data": {
    "type": "news",
    "id": "123"
  }
}
```

## Client Integration

To receive notifications on client devices, you need to:

1. Set up Firebase in your client app
2. Get the FCM token from the client
3. Send the token to your server and store it
4. Use the token to send notifications from your server 