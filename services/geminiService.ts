import { GoogleGenAI, Type } from "@google/genai";
import { ArchitectureComponent, ArchitecturalRisk } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeArchitectureRisks = async (
  components: ArchitectureComponent[],
  knownRisks: ArchitecturalRisk[]
): Promise<string> => {
  try {
    const ai = getClient();
    const prompt = `
      As a Senior Software Architect, analyze the following system components and existing static analysis risks.
      
      Components:
      ${JSON.stringify(components, null, 2)}

      Known Static Risks:
      ${JSON.stringify(knownRisks, null, 2)}

      Task:
      Identify 3 subtle, high-level architectural risks that static analysis might miss (e.g., coupling, scalability bottlenecks, single points of failure, tech stack drift).
      Provide a concise summary.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are ArchFlow, an expert software architecture auditor. You prioritize scalability, maintainability, and security.",
      }
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Unable to perform AI analysis. Please check your API configuration.";
  }
};

export const chatWithArchitect = async (
  history: { role: string; content: string }[],
  userMessage: string
) => {
  try {
    const ai = getClient();
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are ArchFlow, an intelligent architecture decision support assistant. 
        Your goal is to help engineers write Architecture Decision Records (ADRs).
        Always structure your advice with:
        1. Context
        2. Decision Options
        3. Trade-offs (Pros/Cons)
        4. Recommendation`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.content }]
      }))
    });

    const response = await chat.sendMessage({ message: userMessage });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I am having trouble connecting to the architecture knowledge base.";
  }
};
