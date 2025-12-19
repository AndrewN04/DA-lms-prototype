import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn (className utility)", () => {
    it("should merge class names correctly", () => {
        expect(cn("foo", "bar")).toBe("foo bar");
    });

    it("should handle conditional classes", () => {
        expect(cn("base", true && "active", false && "inactive")).toBe("base active");
    });

    it("should handle undefined and null values", () => {
        expect(cn("base", undefined, null, "end")).toBe("base end");
    });

    it("should merge Tailwind classes correctly", () => {
        expect(cn("px-4", "px-6")).toBe("px-6");
        expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500");
    });

    it("should handle empty inputs", () => {
        expect(cn()).toBe("");
    });

    it("should handle array of classes", () => {
        expect(cn(["foo", "bar"])).toBe("foo bar");
    });

    it("should handle object notation", () => {
        expect(cn({ active: true, disabled: false })).toBe("active");
    });

    it("should handle complex Tailwind merging", () => {
        expect(cn("p-4 bg-red-500", "p-2")).toBe("bg-red-500 p-2");
        expect(cn("text-sm font-bold", "text-lg")).toBe("font-bold text-lg");
    });

    it("should handle mixed inputs", () => {
        expect(
            cn("base", ["array-class"], { "object-class": true }, undefined, "end")
        ).toBe("base array-class object-class end");
    });
});
