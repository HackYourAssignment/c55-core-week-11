import fetch from 'node-fetch';

export async function fetchQuizQuestions(topic = 'Capital Cities') {
  const apiKey = process.env.OPENAI_API_KEY;
  const url = 'https://api.openai.com/v1/chat/completions';

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a quiz generator. Output ONLY JSON.' },
          {
            role: 'user',
            content: `Generate 10 multiple-choice questions about ${topic}. Return a JSON object with a "questions" key.`,
          },
        ],
        response_format: { type: 'json_object' },
      }),
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);

    const content = JSON.parse(data.choices[0].message.content);
    return content.questions;
  } catch (error) {
    throw new Error(`AI Fetch Failed: ${error.message}`);
  }
}
