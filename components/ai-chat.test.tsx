import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AIChat } from "./ai-chat";

// Mock fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("AIChat Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render the chat toggle button", () => {
    render(<AIChat userRole="student" />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("should display AI Learning Assistant header when opened", async () => {
    render(<AIChat userRole="student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText("AI Learning Assistant")).toBeInTheDocument();
    });
  });

  it("should open chat window when toggle button is clicked", async () => {
    render(<AIChat userRole="student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText("AI Learning Assistant")).toBeInTheDocument();
    });
  });

  it("should display welcome message when opened", async () => {
    render(<AIChat userRole="student" userName="Test Student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText(/Hi Test Student!/)).toBeInTheDocument();
    });
  });

  it("should display suggested prompts", async () => {
    render(<AIChat userRole="student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText("Help me study")).toBeInTheDocument();
      expect(screen.getByText("Explain a concept")).toBeInTheDocument();
      expect(screen.getByText("Assignment tips")).toBeInTheDocument();
    });
  });

  it("should have a message input field", async () => {
    render(<AIChat userRole="student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(
        screen.getByPlaceholderText("Ask me anything...")
      ).toBeInTheDocument();
    });
  });

  it("should minimize the chat when minimize button is clicked", async () => {
    render(<AIChat userRole="student" />);

    // Open the chat
    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText("AI Learning Assistant")).toBeInTheDocument();
    });

    // Find and click minimize button
    const minimizeButton = screen.getAllByRole("button")[1]; // First button after header
    fireEvent.click(minimizeButton);

    await waitFor(() => {
      // Chat window should be closed - placeholder text won't be present
      expect(
        screen.queryByPlaceholderText("Ask me anything...")
      ).not.toBeInTheDocument();
    });
  });

  it("should display powered by Gemini text when opened", async () => {
    render(<AIChat userRole="student" />);

    // Open the chat
    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText("Powered by Gemini")).toBeInTheDocument();
    });
  });
});

describe("AIChat Form Elements", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should have an input field and submit button", async () => {
    render(<AIChat userRole="student" />);

    // Open the chat
    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      const input = screen.getByPlaceholderText("Ask me anything...");
      expect(input).toBeInTheDocument();
      // Check that send button exists (there should be multiple buttons: minimize, close, send)
      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBeGreaterThanOrEqual(3);
    });
  });

  it("should allow typing in the input field", async () => {
    render(<AIChat userRole="student" />);

    // Open the chat
    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(
        screen.getByPlaceholderText("Ask me anything...")
      ).toBeInTheDocument();
    });

    // Type a message
    const input = screen.getByPlaceholderText(
      "Ask me anything..."
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Hello AI" } });

    expect(input.value).toBe("Hello AI");
  });

  it("should have suggested prompt buttons", async () => {
    render(<AIChat userRole="student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText("Help me study")).toBeInTheDocument();
    });
  });

  it("should render header with close button", async () => {
    render(<AIChat userRole="student" />);

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      // Check for X button (close)
      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBeGreaterThanOrEqual(2);
    });
  });
});
