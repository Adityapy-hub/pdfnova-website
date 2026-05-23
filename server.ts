import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json({ limit: "50mb" }));

const PORT = 3000;

// Lazy initialization of GoogleGenAI to prevent crash if key is missing during boot
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    throw new Error("GEMINI_API_KEY is not configured in Secrets. Go to Settings > Secrets to configure your Gemini API Key.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// Check configuration state
app.get("/api/ai/config-status", (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const isOk = !!(apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "");
  res.json({ configured: isOk });
});

// API Endpoint: Summarize Document
app.post("/api/ai/summarize", async (req, res) => {
  try {
    const { text, filename, tone = "professional" } = req.body;
    if (!text) {
      return res.status(400).json({ error: "No document text content provided to summarize." });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are a premium AI document analyst. Your job is to summarize documents cleanly, objectively, and with outstanding formatting. Use styled headings, bullet points, and key metrics. Keep it visually engaging and highly structured.`;
    
    const prompt = `Please summarize the document: "${filename || "Uploaded Document"}"
Target tone: ${tone}

Document Content Snippet/Full Text:
${text}

Generate an exhaustive, high-fidelity executive summary with:
1. Executive Overview: A quick summary paragraph
2. Key Metrics & Dates: Extracted from the document text
3. Structured Highlights: Dynamic list of critical details, structural elements, or terms
4. Key Action Items / Next Steps: Suggested actionable insights based on the document's content.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: { systemInstruction },
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error("Error in /api/ai/summarize:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during summarization." });
  }
});

// API Endpoint: Chat / Q&A with Document Text
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history = [], filename, documentText } = req.body;
    if (!message) {
      return res.status(400).json({ error: "No message query provided." });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are PDFNova AI, an advanced conversational PDF assistant. 
You answer user questions about their uploaded document named "${filename || "Uploaded File"}".
The full document text matches the following context. Match facts accurately and do not invent figures. If you don't know the answer or if the text doesn't contain it, say so gently, but try to suggest helpful ideas.
Always display responses in clear markdown formatting.

Document Context:
\"\"\"
${documentText || "No context text was able to be read. Suggest the user upload a file or write text."}
\"\"\"`;

    // Construct the contents from history
    // history format: [{ role: 'user' | 'model', text: string }]
    const contents: any[] = [];
    
    // Process previous history
    for (const h of history) {
      contents.push({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.text }],
      });
    }

    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in /api/ai/chat:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during chat dialogue." });
  }
});

// API Endpoint: Translate Document
app.post("/api/ai/translate", async (req, res) => {
  try {
    const { text, targetLanguage, filename } = req.body;
    if (!text) {
      return res.status(400).json({ error: "No text provided to translate." });
    }
    if (!targetLanguage) {
      return res.status(400).json({ error: "No target language provided." });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are a professional native translator. Translate document texts with absolute linguistic accuracy, maintaining the exact layout, paragraphs, heading hierarchy, and style from the source. Do not add conversational intro/outro text, just output the translated document.`;

    const prompt = `Translate the following text extracted from the document "${filename || "Uploaded File"}" into "${targetLanguage}":

${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: { systemInstruction },
    });

    res.json({ translatedText: response.text });
  } catch (error: any) {
    console.error("Error in /api/ai/translate:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during translation." });
  }
});

// API Endpoint: Document Intelligent Parsing / OCR Extractor
app.post("/api/ai/ocr", async (req, res) => {
  try {
    const { base64Image, text, filename } = req.body;
    
    const ai = getGeminiClient();
    
    let prompt = "";
    let contentsPayload: any = null;

    if (base64Image) {
      // Image mode
      const mimeType = base64Image.split(";")[0].split(":")[1] || "image/png";
      const cleanedBase64 = base64Image.split(",")[1] || base64Image;
      
      const imagePart = {
        inlineData: {
          mimeType,
          data: cleanedBase64
        }
      };

      const textPart = {
        text: `Analyze this document page snapshot and extract structured data into JSON format. We need details such as document title, metadata, dates, total cost (if bill/invoice), and a full tabular mapping of key properties or products. Fill keys cleanly.`
      };

      contentsPayload = { parts: [imagePart, textPart] };
    } else if (text) {
      // Plain text mode
      prompt = `Analyze the following extracted document text from "${filename || "Uploaded Document"}" and extract key structured information in JSON format:
${text}

Provide structured output conforming to this fields layout:
{
  "documentTitle": "The inferred or exact title",
  "documentType": "Invoice / Report / Memo / Proposal / Contract etc.",
  "authorOrIssuer": "Name of entity/person who produced the file",
  "dates": ["list of important dates discovered"],
  "financialTotal": "Inferred monetary totals if any, else 'N/A'",
  "keyConcepts": ["3-5 prominent concepts or terms found"],
  "summarySnippet": "A short, two-sentence dynamic summary"
}`;
      contentsPayload = prompt;
    } else {
      return res.status(400).json({ error: "Either base64Image or document text must be provided for AI OCR metadata extraction." });
    }

    const systemInstruction = "You are a professional layout-aware OCR extraction agent. You always output valid, clean JSON data. Do not wrap the JSON output in markdown ```json blocks; output raw JSON only.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contentsPayload,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            documentTitle: { type: Type.STRING },
            documentType: { type: Type.STRING },
            authorOrIssuer: { type: Type.STRING },
            dates: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            financialTotal: { type: Type.STRING },
            keyConcepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            summarySnippet: { type: Type.STRING }
          },
          required: ["documentTitle", "documentType", "authorOrIssuer", "dates", "keyConcepts", "summarySnippet"]
        }
      }
    });

    res.json({ structuredData: JSON.parse(response.text || "{}") });
  } catch (error: any) {
    console.error("Error in /api/ai/ocr:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during OCR extraction." });
  }
});

// Setup Vite Dev Server / Static Asset Streaming
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PDFNova full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
