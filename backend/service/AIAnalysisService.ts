import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const AIAnalysisService = {
  async analyzeNovelty(description: string) {
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not set. Returning mock results.");
      return { 
        summary: "Innovation analysis fallback. Please configure API key for live insights.", 
        noveltyScore: 75,
        potentialCategories: ["General Technology"],
        recommendations: ["Review existing prior art", "Consult with an IP professional"]
      };
    }

    try {
      const model = ai.getGenerativeModel({ model: "gemini-3-flash-preview" });
      
      const prompt = `
        You are an expert Intellectual Property consultant. Analyze the following invention description.
        Provide a structured JSON response evaluating its novelty, suggesting patent categories, and giving strategic recommendations.
        
        Invention Description:
        "${description}"
      `;

      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              noveltyScore: { type: Type.NUMBER },
              potentialCategories: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["summary", "noveltyScore", "potentialCategories", "recommendations"]
          }
        }
      });

      const text = result.response.text();
      return JSON.parse(text);
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      return { 
        summary: "AI analysis encountered an error.", 
        noveltyScore: 0,
        potentialCategories: ["Error"],
        recommendations: ["Retry later"]
      };
    }
  }
};
