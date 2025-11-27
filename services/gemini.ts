
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Topic, Course, LessonContent, Quiz } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
const MODEL_ID = 'gemini-2.5-flash';

// --- Chat Helper ---
export const chatWithTutor = async (
  history: ChatMessage[], 
  newMessage: string, 
  currentTopic: Topic
): Promise<string> => {
  if (!process.env.API_KEY) return "I need an API Key to function properly.";

  try {
    const contextPrompt = `
      You are an expert tutor specializing in ${currentTopic.label}.
      The user is viewing the topic: "${currentTopic.description}".
      Answer briefly and helpfully.
      Previous chat:
      ${history.map(m => `${m.role}: ${m.text}`).join('\n')}
      User: ${newMessage}
    `;

    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: contextPrompt,
    });

    return response.text || "I'm not sure how to answer that.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I encountered an error.";
  }
};

// --- Resource Suggestions ---
export const suggestResources = async (topicName: string): Promise<any[]> => {
    if (!process.env.API_KEY) return [];

    try {
        const prompt = `
            List 3 high-quality learning resources for "${topicName}".
            Return JSON array. Each object: title, url, description, type (article, video, course, book, tool).
        `;
        const response = await ai.models.generateContent({
            model: MODEL_ID,
            contents: prompt,
            config: { responseMimeType: 'application/json' }
        });
        const text = response.text;
        return text ? JSON.parse(text) : [];
    } catch (e) {
        console.error("Resource suggestion failed", e);
        return [];
    }
}

// --- Course Generation ---

export const generateCourseStructure = async (
  topic: string, 
  level: string, 
  goal: string, 
  timeCommitment: string
): Promise<Course | null> => {
  if (!process.env.API_KEY) return null;

  const prompt = `
    Create a comprehensive course structure for: "${topic}".
    Target Level: ${level}
    Goal: ${goal}
    Time Commitment: ${timeCommitment}

    Return a valid JSON object matching this structure exactly:
    {
      "topic": "${topic}",
      "title": "Engaging Course Title",
      "description": "Brief inspiring description",
      "difficulty": "${level}",
      "estimatedDuration": "e.g. 4 weeks",
      "modules": [
        {
          "id": "mod-1",
          "title": "Module Title",
          "description": "Module description",
          "order": 1,
          "lessons": [
            {
              "id": "les-1-1",
              "title": "Lesson Title",
              "type": "text",
              "duration": "15 min"
            }
          ]
        }
      ]
    }
    Generate at least 3 modules.
    IMPORTANT: The last lesson of each module MUST be of type "quiz" with title "Module Quiz".
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });
    
    if (response.text) {
      const data = JSON.parse(response.text);
      return {
        ...data,
        id: `course-${Date.now()}`,
        generatedAt: Date.now()
      } as Course;
    }
    return null;
  } catch (e) {
    console.error("Course generation failed", e);
    return null;
  }
};

export const generateLessonContent = async (
  topic: string,
  lessonTitle: string,
  userLevel: string
): Promise<LessonContent | null> => {
  if (!process.env.API_KEY) return null;

  const prompt = `
    Write a detailed educational lesson about "${lessonTitle}" for the course "${topic}".
    Target Audience: ${userLevel} learner.
    
    Return a valid JSON object:
    {
      "introduction": "Engaging introduction to the concept",
      "sections": [
        {
          "heading": "Section Heading",
          "body": "Detailed explanation using markdown formatting. Use bold, lists, and clear paragraphs. Include analogies."
        },
        {
          "heading": "Real World Example",
          "body": "A concrete example or case study."
        }
      ],
      "keyTakeaways": ["Point 1", "Point 2", "Point 3"],
      "practiceExercise": "A specific task for the student to try."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });
    
    if (response.text) {
      return JSON.parse(response.text) as LessonContent;
    }
    return null;
  } catch (e) {
    console.error("Lesson generation failed", e);
    return null;
  }
};

export const generateQuizContent = async (
  topic: string,
  moduleTitle: string,
  userLevel: string
): Promise<Quiz | null> => {
  if (!process.env.API_KEY) return null;

  const prompt = `
    Create a quiz for the module "${moduleTitle}" in the course "${topic}".
    Target Audience: ${userLevel} learner.
    
    Return a valid JSON object:
    {
      "questions": [
        {
          "id": "q1",
          "question": "The question text",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswerIndex": 0, // 0-based index of correct option
          "explanation": "Why this answer is correct."
        }
      ]
    }
    Generate 3-5 challenging questions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });
    
    if (response.text) {
      return JSON.parse(response.text) as Quiz;
    }
    return null;
  } catch (e) {
    console.error("Quiz generation failed", e);
    return null;
  }
};
