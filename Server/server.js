const express = require('express');
const cors = require('cors');
const nlp = require('compromise');
const Sentiment = require('sentiment');

const app = express();
const PORT = 5000;

const sentiment = new Sentiment();

// Middleware
app.use(cors());
app.use(express.json());

// POST route for analysis
app.post('/analyse', (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Text is required' });
  }

  // NLP processing
  const doc = nlp(text);
  const sentences = doc.sentences().out('array'); // Split into sentences
  const tags = doc.nouns().out('array');          // Extract nouns as tags

  // Sentiment analysis
  const result = sentiment.analyze(text);
  const sentimentScore = result.score;
  const sentiLabel = sentimentScore > 0 ? 'positive' : sentimentScore < 0 ? 'negative' : 'neutral';

  // Response
  return res.json({
    sentences,
    tags,
    sentimentScore,
    sentiLabel
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🧠 Thought Organizer backend running on http://localhost:${PORT}`);
});
