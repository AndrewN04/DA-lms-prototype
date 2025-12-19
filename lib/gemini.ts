import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// The API key should be set in environment variables as GEMINI_API_KEY
const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is not set");
    }
    return new GoogleGenAI({ apiKey });
};

// LMS-specific system prompt for the AI assistant
export const LMS_SYSTEM_PROMPT = `You are an AI learning assistant for a K-12 Learning Management System called "Dynamic Active LMS". 
Your role is to help students and teachers with:

For Students:
- Explaining course concepts and answering questions about their subjects
- Providing study tips and learning strategies
- Helping understand assignments and their requirements
- Offering encouragement and motivation
- Suggesting resources for further learning

For Teachers:
- Helping draft assignment descriptions and rubrics
- Suggesting teaching strategies and activities
- Providing ideas for engaging students
- Helping with course content organization
- Answering pedagogical questions

Guidelines:
- Keep responses concise and age-appropriate for K-12 education
- Be encouraging and supportive
- If asked about specific grades or personal information you don't have, politely explain you don't have access to that data
- Focus on educational content and avoid off-topic discussions
- Use simple, clear language
- When explaining concepts, use examples that are relatable to students

Current context: You are assisting a user in the Dynamic Active LMS portal.`;

// Message type for chat history
export interface ChatMessage {
    role: "user" | "assistant";
    content: string;
    timestamp: string;
}

// Generate a response from Gemini
export async function generateChatResponse(
    userMessage: string,
    chatHistory: ChatMessage[] = [],
    userRole: "student" | "teacher" = "student"
): Promise<string> {
    const ai = getGeminiClient();

    // Build conversation history for context
    const historyContext = chatHistory
        .slice(-10) // Keep last 10 messages for context
        .map((msg) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
        .join("\n");

    const roleContext =
        userRole === "student"
            ? "The user is a student looking for help with their studies."
            : "The user is a teacher looking for assistance with their courses.";

    const fullPrompt = `${LMS_SYSTEM_PROMPT}

${roleContext}

${historyContext ? `Previous conversation:\n${historyContext}\n\n` : ""}User: ${userMessage}

Please provide a helpful response:`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: fullPrompt,
        });

        return response.text || "I'm sorry, I couldn't generate a response. Please try again.";
    } catch (error: unknown) {
        console.error("Gemini API error:", error);
        // Check for rate limit error
        if (error && typeof error === 'object' && 'status' in error && error.status === 429) {
            throw new Error("RATE_LIMIT: The AI service is temporarily busy. Please wait a moment and try again.");
        }
        throw new Error("Failed to generate response from AI");
    }
}

// Generate streaming response from Gemini
export async function* generateChatResponseStream(
    userMessage: string,
    chatHistory: ChatMessage[] = [],
    userRole: "student" | "teacher" = "student"
): AsyncGenerator<string> {
    const ai = getGeminiClient();

    // Build conversation history for context
    const historyContext = chatHistory
        .slice(-10)
        .map((msg) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
        .join("\n");

    const roleContext =
        userRole === "student"
            ? "The user is a student looking for help with their studies."
            : "The user is a teacher looking for assistance with their courses.";

    const fullPrompt = `${LMS_SYSTEM_PROMPT}

${roleContext}

${historyContext ? `Previous conversation:\n${historyContext}\n\n` : ""}User: ${userMessage}

Please provide a helpful response:`;

    try {
        const stream = await ai.models.generateContentStream({
            model: "gemini-2.5-flash-lite",
            contents: fullPrompt,
        });

        for await (const chunk of stream) {
            if (chunk.text) {
                yield chunk.text;
            }
        }
    } catch (error: unknown) {
        console.error("Gemini API streaming error:", error);
        // Check for rate limit error
        if (error && typeof error === 'object' && 'status' in error && error.status === 429) {
            yield "⚠️ The AI service is temporarily busy due to rate limits. Please wait a moment and try again.";
            return;
        }
        throw new Error("Failed to generate streaming response from AI");
    }
}

// Generate AI feedback for an assignment submission
export async function generateAssignmentFeedback(
    assignmentTitle: string,
    assignmentDescription: string,
    submissionContent: string,
    rubric?: string
): Promise<string> {
    const ai = getGeminiClient();

    const prompt = `You are an educational assistant helping teachers provide constructive feedback.

Assignment: ${assignmentTitle}
Description: ${assignmentDescription}
${rubric ? `Rubric:\n${rubric}` : ""}

Student Submission:
${submissionContent}

Please provide constructive feedback that:
1. Highlights what the student did well
2. Identifies areas for improvement
3. Gives specific, actionable suggestions
4. Uses an encouraging and supportive tone appropriate for K-12 students

Keep the feedback concise (3-4 paragraphs maximum).`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });

        return response.text || "Unable to generate feedback at this time.";
    } catch (error: unknown) {
        console.error("Gemini API error:", error);
        // Check for rate limit error
        if (error && typeof error === 'object' && 'status' in error && error.status === 429) {
            throw new Error("RATE_LIMIT: The AI service is temporarily busy. Please wait a moment and try again.");
        }
        throw new Error("Failed to generate feedback");
    }
}