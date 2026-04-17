import axios from "axios";

export const generateAIResponse = async (profile, message) => {
  try {
    const prompt = `
Student Profile:
Skills: ${profile?.skills}
Interests: ${profile?.interests}

Question: ${message}
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: "Bearer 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",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (err) {
    console.log(err);
    return "AI unavailable";
  }
};