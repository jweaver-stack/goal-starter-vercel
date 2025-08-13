export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { draft } = req.body;
  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'Missing OpenAI API key' });
  }
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an assistant that rewrites student-written goal drafts into clear, grammatically correct, and motivational goals." },
          { role: "user", content: draft }
        ],
        max_tokens: 150
      })
    });
    const data = await response.json();
    const goal = data.choices?.[0]?.message?.content?.trim();
    res.status(200).json({ goal });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
