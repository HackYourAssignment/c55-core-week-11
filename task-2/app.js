import fetch from 'node-fetch';

export async function fetchQuizQuestions(topic = 'Capital Cities') {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a quiz generator. Output ONLY JSON.' },
          {
            role: 'user',
            content: `Generate 10 multiple-choice questions about ${topic}. Return JSON with a "questions" key.`,
          },
        ],
        response_format: { type: 'json_object' },
      }),
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);

    return JSON.parse(data.choices[0].message.content).questions;
  } catch (err) {
    throw new Error(`AI Fetch Failed: ${err.message}`);
  }
}
