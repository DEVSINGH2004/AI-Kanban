const { GoogleGenerativeAI } = require("@google/generative-ai");

async function breakTaskIntoSubtasks(title, description) {
  // Validate API key exists
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: {
      temperature: 0.6,
      responseMimeType: "application/json"
    }
  });

  const prompt = `
You are a senior software engineer.

Break the following task into 3-6 clear actionable subtasks.

Task Title: ${title}
Task Description: ${description}

Return ONLY valid JSON in this format:

{
  "subtasks": [
    { "title": "", "description": "" }
  ]
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    // Parse and validate JSON
    const parsed = JSON.parse(text);
    
    // Validate structure
    if (!parsed.subtasks || !Array.isArray(parsed.subtasks)) {
      throw new Error("Invalid response structure");
    }
    
    return parsed; // Return parsed object, not raw text
  } catch (error) {
    console.error("Error breaking task into subtasks:", error);
    throw error;
  }
}

module.exports = { breakTaskIntoSubtasks };