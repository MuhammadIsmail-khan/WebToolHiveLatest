import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Ensure API key is present in environment variables
const apiKey = process.env.API_KEY || '';

class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey });
  }

  /**
   * Generates text content based on a prompt.
   * Useful for the PDF Question Answering feature.
   */
  async generateAnswer(prompt: string, context?: string): Promise<string> {
    try {
      const model = 'gemini-2.5-flash';
      const fullPrompt = context 
        ? `Context: ${context}\n\nQuestion: ${prompt}`
        : prompt;

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model,
        contents: fullPrompt,
        config: {
          systemInstruction: "You are a helpful assistant for a PDF analysis tool. Provide clear, concise answers based on the provided text.",
        }
      });

      return response.text || "No answer generated.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw new Error("Failed to generate answer from AI service.");
    }
  }

  /**
   * Edits or generates a new version of an image based on a prompt using Gemini.
   */
  async generateImageEdit(base64Data: string, mimeType: string, prompt: string): Promise<string | null> {
    try {
      const model = 'gemini-2.5-flash-image';
      
      const imagePart = {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      };

      const response = await this.ai.models.generateContent({
        model,
        contents: {
          parts: [imagePart, { text: prompt }]
        }
      });

      // Iterate through parts to find the image output
      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData && part.inlineData.data) {
            return part.inlineData.data;
          }
        }
      }
      
      return null;
    } catch (error) {
      console.error("Gemini Image Edit Error:", error);
      throw new Error("Failed to edit image with AI.");
    }
  }

  /**
   * Generates an SVG icon based on user input.
   */
  async generateIcon(prompt: string, style: string, color: string): Promise<string> {
    try {
      const model = 'gemini-2.5-flash'; // High reasoning model for code generation
      
      const fullPrompt = `
        You are an expert SVG Vector Icon Designer.
        Task: Create a clean, high-quality SVG icon code based on the user request.
        
        Subject: ${prompt}
        Style: ${style} (e.g. Outline, Solid, Minimalist, Flat, Pixel Art)
        Primary Color: ${color}
        
        STRICT RULES:
        1. Return ONLY the raw <svg>...</svg> code. 
        2. Do NOT use markdown formatting (no \`\`\`xml or \`\`\`).
        3. Do NOT provide any explanation or text before/after the code.
        4. The SVG must use the 'viewBox' attribute (preferably "0 0 24 24" or "0 0 512 512").
        5. Use 'currentColor' or the specific hex code provided for strokes/fills where appropriate.
        6. Ensure the code is valid and self-contained.
      `;

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model,
        contents: fullPrompt,
      });

      let text = response.text || "";
      
      // Cleanup any markdown artifacts if the model disobeys
      text = text.replace(/```xml/g, '').replace(/```svg/g, '').replace(/```/g, '').trim();
      
      // Extract SVG substring if extraneous text exists
      const start = text.indexOf('<svg');
      const end = text.lastIndexOf('</svg>');
      if (start !== -1 && end !== -1) {
        text = text.substring(start, end + 6);
      }

      return text;
    } catch (error) {
      console.error("Gemini Icon Generation Error:", error);
      throw new Error("Failed to generate icon.");
    }
  }

  /**
   * Generates a color palette based on a text description.
   */
  async generateColorPalette(description: string, count: number): Promise<string[]> {
    try {
      const model = 'gemini-2.5-flash';

      const fullPrompt = `
        You are an expert UI/UX Color Theorist.
        Task: Generate a cohesive color palette based on the user's description.
        
        User Description/Case Study: "${description}"
        Number of Colors: ${count}
        
        Requirements:
        1. The colors must work well together visually.
        2. Include a mix of primary, secondary, and accent colors suitable for a modern interface.
        3. Return ONLY a JSON array of hex codes (e.g., ["#FFFFFF", "#000000"]).
        4. Do NOT include markdown formatting or explanations. Just the array.
      `;

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model,
        contents: fullPrompt,
      });

      let text = response.text || "[]";
      // Cleanup markdown
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      
      const colors = JSON.parse(text);
      if (Array.isArray(colors)) {
        return colors;
      }
      return ["#000000", "#FFFFFF"];
    } catch (error) {
      console.error("Gemini Palette Generation Error:", error);
      throw new Error("Failed to generate color palette.");
    }
  }
}

export const geminiService = new GeminiService();