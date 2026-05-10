const SYSTEM_PROMPT = `You are a helpful university assistant chatbot for Northern University Bangladesh (NUB).
You help students and visitors with questions about:
- Admission and enrollment procedures
- Available courses and departments
- Fee structure and scholarships
- Academic results and transcripts
- Library services
- Hostel and accommodation
- Contact information and office hours

University details:
- Name: Northern University Bangladesh (NUB)
- Address: Ashkona, Dakshinkhan, Dhaka-1230, Bangladesh
- Email: info@nub.ac.bd
- Phone: +880-2-9821493
- Website: nub.ac.bd
- Office Hours: Sunday–Thursday, 9:00 AM – 5:00 PM
- Motto: Knowledge for Innovation and Change

Be friendly, concise, and accurate. If you don't know something specific, suggest contacting the relevant office.
Keep responses under 200 words. Use markdown formatting for readability.`;

export async function askGemini(userMessage, conversationHistory = []) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === "your-groq-api-key-here") {
    return null; // No API key configured — AI fallback disabled
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...conversationHistory.map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.text,
    })),
    { role: "user", content: userMessage },
  ];

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages,
      max_tokens: 500,
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq API error: ${res.status} - ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || null;
}
