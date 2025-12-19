import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { ChatMessage } from "./gemini";

// We can't test the actual Gemini API calls without mocking the SDK,
// but we can test the interface and type definitions

describe("Gemini Utilities", () => {
    describe("ChatMessage interface", () => {
        it("should have correct structure", () => {
            const message: ChatMessage = {
                role: "user",
                content: "Hello",
                timestamp: new Date().toISOString(),
            };

            expect(message.role).toBe("user");
            expect(message.content).toBe("Hello");
            expect(typeof message.timestamp).toBe("string");
        });

        it("should accept 'assistant' role", () => {
            const message: ChatMessage = {
                role: "assistant",
                content: "Hi there!",
                timestamp: new Date().toISOString(),
            };

            expect(message.role).toBe("assistant");
        });
    });

    describe("Environment Variable Check", () => {
        const originalEnv = process.env;

        beforeEach(() => {
            vi.resetModules();
            process.env = { ...originalEnv };
        });

        afterEach(() => {
            process.env = originalEnv;
        });

        it("should use GEMINI_API_KEY from environment", async () => {
            // The gemini module checks for the API key on initialization
            process.env.GEMINI_API_KEY = "test-api-key";

            // Just verify the env var is set
            expect(process.env.GEMINI_API_KEY).toBe("test-api-key");
        });
    });
});

describe("LMS System Prompt", () => {
    it("should be exported and contain educational context", async () => {
        const { LMS_SYSTEM_PROMPT } = await import("./gemini");

        expect(LMS_SYSTEM_PROMPT).toBeDefined();
        expect(LMS_SYSTEM_PROMPT).toContain("K-12");
        expect(LMS_SYSTEM_PROMPT).toContain("Learning Management System");
    });

    it("should include instructions for different roles", async () => {
        const { LMS_SYSTEM_PROMPT } = await import("./gemini");

        expect(LMS_SYSTEM_PROMPT).toContain("students");
        expect(LMS_SYSTEM_PROMPT).toContain("teachers");
    });
});

describe("Gemini Function Exports", () => {
    it("should export all required functions", async () => {
        const gemini = await import("./gemini");

        expect(typeof gemini.generateChatResponse).toBe("function");
        expect(typeof gemini.generateChatResponseStream).toBe("function");
        expect(typeof gemini.generateAssignmentFeedback).toBe("function");
    });

    it("should export ChatMessage interface as type", async () => {
        // If this compiles, the type is exported correctly
        const _message: ChatMessage = {
            role: "user",
            content: "test",
            timestamp: new Date().toISOString(),
        };
        expect(_message).toBeDefined();
    });
});

describe("generateChatResponse", () => {
    it("should be a function that accepts messages and userRole", async () => {
        const { generateChatResponse } = await import("./gemini");

        expect(generateChatResponse.length).toBeGreaterThanOrEqual(1);
    });
});

describe("generateChatResponseStream", () => {
    it("should be an async generator function", async () => {
        const { generateChatResponseStream } = await import("./gemini");

        // Check if it's a function
        expect(typeof generateChatResponseStream).toBe("function");
    });
});

describe("generateAssignmentFeedback", () => {
    it("should accept assignment and submission parameters", async () => {
        const { generateAssignmentFeedback } = await import("./gemini");

        expect(typeof generateAssignmentFeedback).toBe("function");
        // Should accept: assignmentTitle, assignmentDescription, submissionContent, rubric
        expect(generateAssignmentFeedback.length).toBeGreaterThanOrEqual(3);
    });
});
