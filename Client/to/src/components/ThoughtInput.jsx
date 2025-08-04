import React, { useState } from 'react';
import axios from 'axios';

function ThoughtInput() {
  const [text, setText] = useState('');
  const [sentences, setSentences] = useState([]);
  const [tags, setTags] = useState([]);
  const [sentiment, setSentiment] = useState({ label: '', score: 0 });

  const handleSubmit = async () => {
    try {
      const response = await axios.post('http://localhost:5000/analyse', { text });

      const { sentences, tags, sentimentScore, sentiLabel } = response.data;

      setSentences(sentences);
      setTags(tags);
      setSentiment({ label: sentiLabel, score: sentimentScore });
      setText('');
    } catch (error) {
      console.log('Error sending request:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 text-center">🧠 Thought Organizer</h1>

      <textarea
        id="textid"
        placeholder="Type your thoughts..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        className="w-full border border-gray-300 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex justify-center">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md transition"
        >
          Organize
        </button>
      </div>

      {sentences.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">📋 Organized Thoughts:</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-800">
            {sentences.map((sentence, index) => (
              <li key={index}>{sentence}</li>
            ))}
          </ul>
        </div>
      )}

      {tags.length > 0 && (
        <div className="bg-gray-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">🏷️ Extracted Tags:</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {sentiment.label && (
        <div className="bg-gray-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">🧠 Sentiment Analysis:</h3>
          <p
            className={`text-base font-medium ${
              sentiment.label === 'positive'
                ? 'text-green-600'
                : sentiment.label === 'negative'
                ? 'text-red-600'
                : 'text-yellow-600'
            }`}
          >
            {sentiment.label.toUpperCase()} (Score: {sentiment.score})
          </p>
        </div>
      )}
    </div>
  );
}

export default ThoughtInput;
