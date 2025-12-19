import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  pageVariants,
  itemVariants,
  fadeVariants,
  scaleVariants,
  slideVariants,
  PageTransition,
  AnimatedItem,
} from "./page-transition";

describe("Animation Variants", () => {
  describe("pageVariants", () => {
    it("should have hidden state with opacity 0", () => {
      expect(pageVariants.hidden).toEqual({ opacity: 0 });
    });

    it("should have visible state with opacity 1 and stagger", () => {
      expect(pageVariants.visible).toHaveProperty("opacity", 1);
      expect(pageVariants.visible).toHaveProperty("transition");
      expect(
        (pageVariants.visible as { transition: { staggerChildren: number } })
          .transition.staggerChildren
      ).toBe(0.1);
    });

    it("should have exit state", () => {
      expect(pageVariants.exit).toHaveProperty("opacity", 0);
    });
  });

  describe("itemVariants", () => {
    it("should have hidden state with opacity 0 and y offset", () => {
      expect(itemVariants.hidden).toEqual({ opacity: 0, y: 20 });
    });

    it("should have visible state with opacity 1 and y 0", () => {
      expect(itemVariants.visible).toHaveProperty("opacity", 1);
      expect(itemVariants.visible).toHaveProperty("y", 0);
    });
  });

  describe("fadeVariants", () => {
    it("should have hidden state with opacity 0", () => {
      expect(fadeVariants.hidden).toEqual({ opacity: 0 });
    });

    it("should have visible state with opacity 1", () => {
      expect(fadeVariants.visible).toHaveProperty("opacity", 1);
    });

    it("should have exit state with opacity 0", () => {
      expect(fadeVariants.exit).toHaveProperty("opacity", 0);
    });
  });

  describe("scaleVariants", () => {
    it("should have hidden state with opacity 0 and scale 0.95", () => {
      expect(scaleVariants.hidden).toEqual({ opacity: 0, scale: 0.95 });
    });

    it("should have visible state with opacity 1 and scale 1", () => {
      expect(scaleVariants.visible).toHaveProperty("opacity", 1);
      expect(scaleVariants.visible).toHaveProperty("scale", 1);
    });

    it("should use spring transition for visible state", () => {
      expect(
        (scaleVariants.visible as { transition: { type: string } }).transition
          .type
      ).toBe("spring");
    });
  });

  describe("slideVariants", () => {
    it("should have hidden state with opacity 0 and x offset", () => {
      expect(slideVariants.hidden).toEqual({ opacity: 0, x: -20 });
    });

    it("should have visible state with opacity 1 and x 0", () => {
      expect(slideVariants.visible).toHaveProperty("opacity", 1);
      expect(slideVariants.visible).toHaveProperty("x", 0);
    });

    it("should have exit state with positive x offset", () => {
      expect(slideVariants.exit).toHaveProperty("x", 20);
    });
  });
});

describe("PageTransition Component", () => {
  it("should render children", () => {
    render(
      <PageTransition>
        <div data-testid="child">Test Content</div>
      </PageTransition>
    );

    expect(screen.getByTestId("child")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("should apply custom className", () => {
    render(
      <PageTransition className="custom-class">
        <div>Test</div>
      </PageTransition>
    );

    const container = screen.getByText("Test").parentElement;
    expect(container).toHaveClass("custom-class");
  });

  it("should render with default empty className", () => {
    render(
      <PageTransition>
        <div>Test</div>
      </PageTransition>
    );

    // Should not throw and should render correctly
    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});

describe("AnimatedItem Component", () => {
  it("should render children", () => {
    render(
      <AnimatedItem>
        <div data-testid="animated-child">Animated Content</div>
      </AnimatedItem>
    );

    expect(screen.getByTestId("animated-child")).toBeInTheDocument();
    expect(screen.getByText("Animated Content")).toBeInTheDocument();
  });

  it("should apply custom className", () => {
    render(
      <AnimatedItem className="item-class">
        <div>Item</div>
      </AnimatedItem>
    );

    const container = screen.getByText("Item").parentElement;
    expect(container).toHaveClass("item-class");
  });

  it("should render with default empty className", () => {
    render(
      <AnimatedItem>
        <div>Item</div>
      </AnimatedItem>
    );

    expect(screen.getByText("Item")).toBeInTheDocument();
  });
});

describe("Transition Timing", () => {
  it("pageVariants should have proper exit duration", () => {
    const exit = pageVariants.exit as { transition: { duration: number } };
    expect(exit.transition.duration).toBe(0.2);
  });

  it("itemVariants should have proper visible duration", () => {
    const visible = itemVariants.visible as {
      transition: { duration: number };
    };
    expect(visible.transition.duration).toBe(0.3);
  });

  it("fadeVariants should have matching durations", () => {
    const visible = fadeVariants.visible as {
      transition: { duration: number };
    };
    const exit = fadeVariants.exit as { transition: { duration: number } };
    expect(visible.transition.duration).toBe(0.3);
    expect(exit.transition.duration).toBe(0.2);
  });

  it("slideVariants should have proper durations", () => {
    const visible = slideVariants.visible as {
      transition: { duration: number };
    };
    const exit = slideVariants.exit as { transition: { duration: number } };
    expect(visible.transition.duration).toBe(0.3);
    expect(exit.transition.duration).toBe(0.2);
  });

  it("scaleVariants should have spring animation properties", () => {
    const visible = scaleVariants.visible as {
      transition: { type: string; stiffness: number; damping: number };
    };
    expect(visible.transition.type).toBe("spring");
    expect(visible.transition.stiffness).toBe(300);
    expect(visible.transition.damping).toBe(30);
  });
});
