import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth } from "./auth-context";
import React from "react";

// Test component to access auth context
function TestComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();

  return (
    <div>
      <div data-testid="authenticated">{isAuthenticated.toString()}</div>
      <div data-testid="user-name">{user?.name ?? "null"}</div>
      <div data-testid="user-role">{user?.role ?? "null"}</div>
      <div data-testid="user-email">{user?.email ?? "null"}</div>
      <button onClick={() => login("test@email.com", "password", "teacher")}>
        Login as Teacher
      </button>
      <button onClick={() => login("student@email.com", "password", "student")}>
        Login as Student
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe("AuthProvider", () => {
  it("should provide initial unauthenticated state", () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId("authenticated").textContent).toBe("false");
    expect(screen.getByTestId("user-name").textContent).toBe("null");
  });

  it("should login as teacher", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText("Login as Teacher"));

    await waitFor(() => {
      expect(screen.getByTestId("authenticated").textContent).toBe("true");
      expect(screen.getByTestId("user-role").textContent).toBe("teacher");
      expect(screen.getByTestId("user-name").textContent).toBe(
        "Ms. Sarah Johnson"
      );
    });
  });

  it("should login as student", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText("Login as Student"));

    await waitFor(() => {
      expect(screen.getByTestId("authenticated").textContent).toBe("true");
      expect(screen.getByTestId("user-role").textContent).toBe("student");
      expect(screen.getByTestId("user-name").textContent).toBe("Alex Chen");
    });
  });

  it("should use provided email when logging in", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText("Login as Teacher"));

    await waitFor(() => {
      expect(screen.getByTestId("user-email").textContent).toBe(
        "test@email.com"
      );
    });
  });

  it("should logout successfully", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Login first
    await user.click(screen.getByText("Login as Teacher"));

    await waitFor(() => {
      expect(screen.getByTestId("authenticated").textContent).toBe("true");
    });

    // Then logout
    await user.click(screen.getByText("Logout"));

    await waitFor(() => {
      expect(screen.getByTestId("authenticated").textContent).toBe("false");
      expect(screen.getByTestId("user-name").textContent).toBe("null");
    });
  });

  it("should switch between roles", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Login as teacher
    await user.click(screen.getByText("Login as Teacher"));

    await waitFor(() => {
      expect(screen.getByTestId("user-role").textContent).toBe("teacher");
    });

    // Switch to student
    await user.click(screen.getByText("Login as Student"));

    await waitFor(() => {
      expect(screen.getByTestId("user-role").textContent).toBe("student");
    });
  });
});

describe("useAuth", () => {
  it("should throw error when used outside AuthProvider", () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    function ComponentWithoutProvider() {
      useAuth();
      return <div>Should not render</div>;
    }

    expect(() => render(<ComponentWithoutProvider />)).toThrow(
      "useAuth must be used within an AuthProvider"
    );

    consoleSpy.mockRestore();
  });
});

describe("User Roles", () => {
  it("should have correct mock user data for teacher", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText("Login as Teacher"));

    await waitFor(() => {
      expect(screen.getByTestId("user-name").textContent).toBe(
        "Ms. Sarah Johnson"
      );
    });
  });

  it("should have correct mock user data for student", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText("Login as Student"));

    await waitFor(() => {
      expect(screen.getByTestId("user-name").textContent).toBe("Alex Chen");
    });
  });
});

describe("Login Function", () => {
  it("should handle login delay (simulated API)", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const startTime = Date.now();
    await user.click(screen.getByText("Login as Teacher"));

    await waitFor(() => {
      expect(screen.getByTestId("authenticated").textContent).toBe("true");
    });

    const endTime = Date.now();
    // Should take at least 500ms due to simulated delay
    expect(endTime - startTime).toBeGreaterThanOrEqual(400); // Allow some margin
  });
});
