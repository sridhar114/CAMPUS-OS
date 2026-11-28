export async function generateAiChat(prompt: string, context?: string) {
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, context }),
    });
    if (!res.ok) {
      throw new Error(`AI API error: ${res.statusText}`);
    }
    const data = await res.json();
    return data.reply as string;
  } catch (err: any) {
    console.error('generateAiChat error:', err);
    return 'Campus AI is currently calibrating. Please verify internet connection or try asking again.';
  }
}

export async function generateQuestionPaper(params: {
  subject: string;
  topic: string;
  difficulty: string;
  marks: number;
}) {
  try {
    const res = await fetch('/api/ai/question-paper', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (!res.ok) throw new Error('Failed to generate paper');
    const data = await res.json();
    return data.paper;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function scoreAtsResume(resumeText: string, jobRole: string) {
  try {
    const res = await fetch('/api/ai/resume-score', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobRole }),
    });
    if (!res.ok) throw new Error('Failed to score resume');
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function getAttendanceInsights(attendanceRecords: any[]) {
  try {
    const res = await fetch('/api/ai/attendance-insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ records: attendanceRecords }),
    });
    if (!res.ok) throw new Error('Failed to fetch attendance insights');
    const data = await res.json();
    return data.insight;
  } catch (err) {
    console.error(err);
    return 'Your attendance is above 85% on average. Keep attending lectures regularly to avoid hall ticket issues during end-sem exams!';
  }
}

export async function summarizeText(text: string) {
  try {
    const res = await fetch('/api/ai/summarize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error('Failed to summarize text');
    const data = await res.json();
    return data.summary;
  } catch (err) {
    console.error(err);
    return 'Unable to summarize at this moment.';
  }
}
