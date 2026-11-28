import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI Client
  const getAi = () => {
    return new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // 1. General AI Chat Assistant
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { prompt, context } = req.body;
      const ai = getAi();

      const systemInstruction = `You are Campus OS AI - an elite, highly intelligent, encouraging academic assistant built for university students, faculty, and administrators. 
      Help answer academic queries, write clean code, summarize complex concepts, provide study tips, draft professional emails, and explain university topics clearly.
      Context provided: ${context || 'General Campus OS Query'}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text || 'No response generated.' });
    } catch (err: any) {
      console.error('Gemini Chat Error:', err);
      res.status(500).json({ error: err.message || 'Failed to process AI chat request' });
    }
  });

  // 2. AI Question Paper & Quiz Generator
  app.post('/api/ai/question-paper', async (req, res) => {
    try {
      const { subject, topic, difficulty, marks } = req.body;
      const ai = getAi();

      const prompt = `Generate a university-level examination paper for Subject: "${subject}", Topic/Unit: "${topic}", Difficulty: "${difficulty}", Total Marks: ${marks}.
      Format the response cleanly into Sections:
      Section A: Multiple Choice Questions (5 MCQs with 4 options and answers)
      Section B: Short Answer Questions (3 questions, 5 marks each)
      Section C: Comprehensive Problem / Analytical Question (1 question, 15 marks)`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an experienced University Controller of Examinations and Senior Professor.',
        },
      });

      res.json({ paper: response.text });
    } catch (err: any) {
      console.error('Question Paper Error:', err);
      res.status(500).json({ error: 'Failed to generate question paper' });
    }
  });

  // 3. AI ATS Resume Scoring
  app.post('/api/ai/resume-score', async (req, res) => {
    try {
      const { resumeText, jobRole } = req.body;
      const ai = getAi();

      const prompt = `Analyze this candidate's resume for the target job role: "${jobRole}".
      Resume Text:
      "${resumeText}"

      Provide output in JSON format with:
      - atsScore: number between 0 and 100
      - matchedKeywords: string array of matched technical skills/keywords
      - missingKeywords: string array of missing high-impact keywords
      - keyStrengths: string array of 3 key strengths
      - improvementTips: string array of 3 actionable suggestions to land interviews.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              atsScore: { type: Type.NUMBER },
              matchedKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              keyStrengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvementTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['atsScore', 'matchedKeywords', 'missingKeywords', 'keyStrengths', 'improvementTips'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Resume Score Error:', err);
      res.status(500).json({ error: 'Failed to evaluate resume' });
    }
  });

  // 4. AI Attendance Insights & Safe Bunk Predictor
  app.post('/api/ai/attendance-insights', async (req, res) => {
    try {
      const { records } = req.body;
      const ai = getAi();

      const prompt = `Analyze these subject attendance records for a student and provide a friendly, strategic 3-bullet advice on attendance management and safe margins before falling below 75% threshold:
      ${JSON.stringify(records, null, 2)}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ insight: response.text });
    } catch (err: any) {
      console.error('Attendance Insight Error:', err);
      res.status(500).json({ error: 'Failed to calculate insights' });
    }
  });

  // 5. AI PDF / Research Paper Summarizer
  app.post('/api/ai/summarize', async (req, res) => {
    try {
      const { text } = req.body;
      const ai = getAi();

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Summarize the following academic text into key takeaways, core findings, and formula/concept bullet points:\n\n${text}`,
      });

      res.json({ summary: response.text });
    } catch (err: any) {
      console.error('Summarize Error:', err);
      res.status(500).json({ error: 'Failed to summarize text' });
    }
  });

  // Serve Vite in dev mode or static files in production mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Campus OS Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
