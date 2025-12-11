require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');
const Twilio = require('twilio');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Database Connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Routes Placeholder
app.get('/', (req, res) => {
  res.send('Cold Calling App Backend Running');
});

app.post('/voice', (req, res) => {
  const VoiceResponse = Twilio.twiml.VoiceResponse;
  const response = new VoiceResponse();
  
  const { To } = req.body;
  
  if (To) {
    const dial = response.dial({
      callerId: process.env.TWILIO_CALLER_ID,
      record: 'record-from-ringing-dual',
      statusCallback: `${process.env.BASE_URL}/events`,
      statusCallbackEvent: ['initiated', 'ringing', 'answered', 'completed'],
    });
    dial.number(To);
  } else {
    response.say('Invalid request. No number provided.');
  }

  res.type('text/xml');
  res.send(response.toString());
});

app.post('/token', (req, res) => {
    // Return mock token if no credentials (simulation mode)
    if (!process.env.TWILIO_ACCOUNT_SID) {
        return res.json({ token: 'mock-token' });
    }

    const AccessToken = Twilio.jwt.AccessToken;
    const VoiceGrant = AccessToken.VoiceGrant;

    const voiceGrant = new VoiceGrant({
      outgoingApplicationSid: process.env.TWILIO_TWIML_APP_SID,
      incomingAllow: true,
    });

    const token = new AccessToken(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_API_KEY,
      process.env.TWILIO_API_SECRET,
      { identity: 'agent' }
    );

    token.addGrant(voiceGrant);
    res.json({ token: token.toJwt() });
});


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
