const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { OpenAI } = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const openRouterClient = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

app.post('/api/summarize', async (req, res) => {
  const { text, length = 'medium' } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text input is required.' });
  }

  let lengthGuideline = '';
  switch (length) {
    case 'short':
      lengthGuideline = 'Keep the summary very brief (1-2 sentences).';
      break;
    case 'long':
      lengthGuideline = 'Provide a detailed summary (4-6 sentences).';
      break;
    case 'medium':
    default:
      lengthGuideline = 'Keep the summary concise (2-4 sentences max).';
      break;
  }

  try {
    const response = await openRouterClient.chat.completions.create({
      model: 'google/gemma-4-26b-a4b-it:free',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `You are an AI that summarizes text and returns structured output.
          
Your task:
- Read the input text
- Generate a summary
- Extract key points
- Detect the overall tone

IMPORTANT RULES:
- Return ONLY valid JSON
- Do NOT include any explanation, text, or formatting outside JSON
- Ensure JSON is properly formatted and parsable

Output format:
{
  "summary": "A concise paragraph summary",
  "key_points": ["Point 1", "Point 2", "Point 3"],
  "tone": "positive | neutral | negative (or similar 1-word tone)"
}

Guidelines:
- ${lengthGuideline} 
- Key points should be meaningful and not repetitive.
- Tone should be a single word.`,
        },
        {
          role: 'user',
          content: text,
        },
      ],
    });

    const completionResponse = response.choices[0].message.content;
    const parsedData = JSON.parse(completionResponse);

    res.json(parsedData);
  } catch (error) {
    console.error('Error generating summary:', error);
    res.status(500).json({ error: 'Failed to generate summary. Please try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
