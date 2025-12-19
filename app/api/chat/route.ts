import { NextRequest, NextResponse } from "next/server";
import { generateChatResponseStream, type ChatMessage } from "@/lib/gemini";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { message, history, userRole } = body as {
            message: string;
            history?: ChatMessage[];
            userRole?: "student" | "teacher";
        };

        if (!message || typeof message !== "string") {
            return NextResponse.json(
                { error: "Message is required" },
                { status: 400 }
            );
        }

        // Check if API key is configured
        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "AI service is not configured. Please set GEMINI_API_KEY." },
                { status: 503 }
            );
        }

        // Create a streaming response
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                try {
                    const generator = generateChatResponseStream(
                        message,
                        history || [],
                        userRole || "student"
                    );

                    for await (const chunk of generator) {
                        controller.enqueue(encoder.encode(chunk));
                    }
                    controller.close();
                } catch (error) {
                    console.error("Streaming error:", error);
                    controller.enqueue(
                        encoder.encode("I'm sorry, I encountered an error. Please try again.")
                    );
                    controller.close();
                }
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache",
                "Transfer-Encoding": "chunked",
            },
        });
    } catch (error) {
        console.error("Chat API error:", error);
        return NextResponse.json(
            { error: "Failed to process chat request" },
            { status: 500 }
        );
    }
}
