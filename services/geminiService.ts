import { GoogleGenAI, Type } from "@google/genai";
import { MishnahData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchMishnahContent = async (chapter: number, mishnah: number): Promise<MishnahData> => {
  const model = "gemini-3-flash-preview";

  const prompt = `
    You are a Torah scholar and educator for 8th-grade students in Israel.
    Please generate content for Pirkei Avot (Ethics of the Fathers), Chapter ${chapter}, Mishnah ${mishnah}.
    
    1. **Text**: The full Hebrew text of the Mishnah with Nikkud (vowels).
    2. **Explanation**: A clear, engaging explanation (Biur) suitable for 8th graders (approx 13-14 years old). It should be based on classic commentaries like Bartenura or Otzar HaTorah but summarized clearly.
    3. **Quiz**: A multiple-choice question with 4 options based on the content, and the index (0-3) of the correct answer.
    4. **Hangman Word**: A single key word from the Mishnah (2-6 letters, Hebrew, no nikkud) for a hangman game.
    5. **Scramble Word**: A different key word or short phrase from the Mishnah (Hebrew, no nikkud) for a word scramble game.

    If the Mishnah does not exist (e.g., Chapter 1 has only 18 Mishnayot and user asks for 19), return null or empty strings, but indicate it invalid. 
    However, mostly assume valid input or handle standard Pirkei Avot structure.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: { type: Type.BOOLEAN, description: "True if this Chapter/Mishnah exists, False if out of range" },
            text: { type: Type.STRING },
            explanation: { type: Type.STRING },
            quiz: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctIndex: { type: Type.INTEGER },
              }
            },
            hangmanWord: { type: Type.STRING },
            scrambleWord: { type: Type.STRING }
          }
        }
      }
    });

    // Clean potential markdown formatting from the response
    const rawText = response.text || "{}";
    const cleanedText = rawText.replace(/```json|```/g, '').trim();
    const json = JSON.parse(cleanedText);

    if (!json.isValid) {
      throw new Error("Mishnah not found");
    }

    return {
      chapter,
      mishnah,
      text: json.text,
      explanation: json.explanation,
      quiz: json.quiz,
      hangmanWord: json.hangmanWord?.replace(/[^\u0590-\u05FF]/g, '') || "תורה", // Fallback sanitization
      scrambleWord: json.scrambleWord?.replace(/[^\u0590-\u05FF]/g, '') || "משנה"
    };

  } catch (error) {
    console.error("Error fetching Mishnah:", error);
    // Fallback mock data in case of error to keep UI functional
    return {
      chapter,
      mishnah,
      text: "שגיאה בטעינת המשנה, אנא נסה שנית או בדוק את חיבור האינטרנט.",
      explanation: "לא ניתן לטעון ביאור כרגע. וודא שמפתח ה-API מוגדר כראוי.",
      quiz: {
        question: "מה קרה?",
        options: ["תקלה טכנית", "אין אינטרנט", "המשנה לא קיימת", "כל התשובות נכונות"],
        correctIndex: 3
      },
      hangmanWord: "שגיאה",
      scrambleWord: "תקלה"
    };
  }
};