
import { GoogleGenAI, Type } from "@google/genai";

// Strictly following initialization guidelines: Use process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getOfficeBriefing = async (userName: string, tasksCount: number, onlineTeamCount: number) => {
  const hour = new Date().getHours();
  const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  const greeting = `Good ${timeOfDay}`;

  try {
    // Basic Text Tasks: Use gemini-3-flash-preview
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Planigo Virtual Office Assistant. Greet ${userName} with "${greeting}". Briefly summarize their day: they have ${tasksCount} tasks pending and ${onlineTeamCount} team members online. Keep it professional, concise, and encouraging. Use 2 sentences max.`,
    });
    // Use .text property, not .text()
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `${greeting}, ${userName}! Ready for another productive day at Planigo?`;
  }
};

export const analyzeWorkspaceActivity = async (prompt: string) => {
  try {
    // General reasoning/Complex tasks: Use gemini-3-pro-preview or gemini-3-flash-preview
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Use .text property
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "I'm having trouble analyzing the workspace right now. Please try again later.";
  }
};
