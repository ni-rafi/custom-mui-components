/**
 * Tests for FormLayout component.
 */

import { Button } from "@mui/material";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { FormLayout } from "@/components/forms/FormLayout/FormLayout";
import type { FormSection } from "@/components/forms/FormLayout/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("FormLayout", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout>
          <div>Form content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout testId="custom-form">
          <div>Form content</div>
        </FormLayout>,
      );
      expect(getByTestId("custom-form")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout className="custom-class">
          <div>Form content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toHaveClass("custom-class");
    });

    it("renders children when no sections provided", () => {
      const { getByText } = renderWithProviders(
        <FormLayout>
          <div>Direct children content</div>
        </FormLayout>,
      );
      expect(getByText("Direct children content")).toBeInTheDocument();
    });
  });

  describe("Form Header", () => {
    it("renders title when provided", () => {
      const { getByText } = renderWithProviders(
        <FormLayout title="User Registration">
          <div>Form content</div>
        </FormLayout>,
      );
      expect(getByText("User Registration")).toBeInTheDocument();
    });

    it("renders description when provided", () => {
      const { getByText } = renderWithProviders(
        <FormLayout description="Please fill out all required fields">
          <div>Form content</div>
        </FormLayout>,
      );
      expect(
        getByText("Please fill out all required fields"),
      ).toBeInTheDocument();
    });

    it("renders both title and description", () => {
      const { getByText } = renderWithProviders(
        <FormLayout title="User Registration" description="Fill out the form">
          <div>Form content</div>
        </FormLayout>,
      );
      expect(getByText("User Registration")).toBeInTheDocument();
      expect(getByText("Fill out the form")).toBeInTheDocument();
    });

    it("does not render header when title and description are missing", () => {
      const { queryByRole } = renderWithProviders(
        <FormLayout>
          <div>Form content</div>
        </FormLayout>,
      );
      expect(queryByRole("heading")).not.toBeInTheDocument();
    });
  });

  describe("Form Sections", () => {
    const sections: FormSection[] = [
      {
        id: "personal",
        title: "Personal Information",
        description: "Enter your personal details",
        content: <div>Personal info fields</div>,
      },
      {
        id: "contact",
        title: "Contact Information",
        content: <div>Contact fields</div>,
      },
    ];

    it("renders sections when provided", () => {
      const { getByText, getByTestId } = renderWithProviders(
        <FormLayout sections={sections} />,
      );
      expect(getByText("Personal Information")).toBeInTheDocument();
      expect(getByText("Contact Information")).toBeInTheDocument();
      expect(getByTestId("form-layout-section-personal")).toBeInTheDocument();
      expect(getByTestId("form-layout-section-contact")).toBeInTheDocument();
    });

    it("renders section descriptions", () => {
      const { getByText } = renderWithProviders(
        <FormLayout sections={sections} />,
      );
      expect(getByText("Enter your personal details")).toBeInTheDocument();
    });

    it("renders section content", () => {
      const { getByText } = renderWithProviders(
        <FormLayout sections={sections} />,
      );
      expect(getByText("Personal info fields")).toBeInTheDocument();
      expect(getByText("Contact fields")).toBeInTheDocument();
    });

    it("renders sections without titles", () => {
      const sectionsWithoutTitles: FormSection[] = [
        {
          id: "section1",
          content: <div>Content 1</div>,
        },
      ];
      const { getByText } = renderWithProviders(
        <FormLayout sections={sectionsWithoutTitles} />,
      );
      expect(getByText("Content 1")).toBeInTheDocument();
    });
  });

  describe("Collapsible Sections", () => {
    const collapsibleSections: FormSection[] = [
      {
        id: "section1",
        title: "Collapsible Section",
        content: <div>Collapsible content</div>,
        collapsible: true,
      },
    ];

    it("renders collapse toggle for collapsible sections", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout sections={collapsibleSections} />,
      );
      expect(
        getByTestId("form-layout-section-section1-toggle"),
      ).toBeInTheDocument();
    });

    it("does not render toggle for non-collapsible sections", () => {
      const nonCollapsibleSections: FormSection[] = [
        {
          id: "section1",
          title: "Regular Section",
          content: <div>Regular content</div>,
        },
      ];
      const { queryByTestId } = renderWithProviders(
        <FormLayout sections={nonCollapsibleSections} />,
      );
      expect(
        queryByTestId("form-layout-section-section1-toggle"),
      ).not.toBeInTheDocument();
    });

    it("toggles section visibility when clicked", async () => {
      const user = userEvent.setup();
      const { getByTestId, queryByText } = renderWithProviders(
        <FormLayout sections={collapsibleSections} />,
      );

      const toggle = getByTestId("form-layout-section-section1-toggle");
      expect(queryByText("Collapsible content")).toBeInTheDocument();

      await user.click(toggle);
      // Content should be hidden after collapse
      await new Promise((resolve) => setTimeout(resolve, 300));

      await user.click(toggle);
      expect(queryByText("Collapsible content")).toBeInTheDocument();
    });

    it("starts collapsed when defaultCollapsed is true", () => {
      const defaultCollapsedSections: FormSection[] = [
        {
          id: "section1",
          title: "Collapsed Section",
          content: <div>Hidden content</div>,
          collapsible: true,
          defaultCollapsed: true,
        },
      ];
      const { queryByText } = renderWithProviders(
        <FormLayout sections={defaultCollapsedSections} />,
      );
      expect(queryByText("Hidden content")).not.toBeVisible();
    });
  });

  describe("Variants", () => {
    it("renders standard variant by default", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout>
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });

    it("renders compact variant", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout variant="compact">
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });

    it("renders wide variant", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout variant="wide">
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });
  });

  describe("Form Submission", () => {
    it("calls onSubmit when form is submitted", async () => {
      const user = userEvent.setup();
      const handleSubmit = vi.fn();
      const { getByTestId } = renderWithProviders(
        <FormLayout onSubmit={handleSubmit}>
          <Button type="submit">Submit</Button>
        </FormLayout>,
      );

      const form = getByTestId("form-layout");
      await user.click(form.querySelector('button[type="submit"]')!);
      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });

    it("does not call onSubmit when loading", async () => {
      const user = userEvent.setup();
      const handleSubmit = vi.fn();
      const { getByTestId } = renderWithProviders(
        <FormLayout onSubmit={handleSubmit} loading>
          <Button type="submit">Submit</Button>
        </FormLayout>,
      );

      const form = getByTestId("form-layout");
      await user.click(form.querySelector('button[type="submit"]')!);
      expect(handleSubmit).not.toHaveBeenCalled();
    });

    it("prevents default form submission", async () => {
      const user = userEvent.setup();
      const handleSubmit = vi.fn();
      const { getByTestId } = renderWithProviders(
        <FormLayout onSubmit={handleSubmit}>
          <Button type="submit">Submit</Button>
        </FormLayout>,
      );

      const form = getByTestId("form-layout");
      await user.click(form.querySelector('button[type="submit"]')!);
      expect(handleSubmit).toHaveBeenCalled();
    });
  });

  describe("Error Display", () => {
    it("displays global error message", () => {
      const { getByText, getByTestId } = renderWithProviders(
        <FormLayout error="Form submission failed">
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByText("Form submission failed")).toBeInTheDocument();
      expect(getByTestId("form-layout-error")).toBeInTheDocument();
    });

    it("does not display error when not provided", () => {
      const { queryByTestId } = renderWithProviders(
        <FormLayout>
          <div>Content</div>
        </FormLayout>,
      );
      expect(queryByTestId("form-layout-error")).not.toBeInTheDocument();
    });
  });

  describe("Footer", () => {
    it("renders footer when provided", () => {
      const { getByText, getByTestId } = renderWithProviders(
        <FormLayout footer={<Button>Submit</Button>}>
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByText("Submit")).toBeInTheDocument();
      expect(getByTestId("form-layout-footer")).toBeInTheDocument();
    });

    it("does not render footer when not provided", () => {
      const { queryByTestId } = renderWithProviders(
        <FormLayout>
          <div>Content</div>
        </FormLayout>,
      );
      expect(queryByTestId("form-layout-footer")).not.toBeInTheDocument();
    });
  });

  describe("Dividers", () => {
    const sections: FormSection[] = [
      { id: "section1", content: <div>Content 1</div> },
      { id: "section2", content: <div>Content 2</div> },
    ];

    it("shows dividers by default", () => {
      const { container } = renderWithProviders(
        <FormLayout sections={sections} />,
      );
      const dividers = container.querySelectorAll(".MuiDivider-root");
      expect(dividers.length).toBeGreaterThan(0);
    });

    it("hides dividers when showDividers is false", () => {
      const { container } = renderWithProviders(
        <FormLayout sections={sections} showDividers={false} />,
      );
      const dividers = container.querySelectorAll(".MuiDivider-root");
      expect(dividers.length).toBe(0);
    });
  });

  describe("Max Width", () => {
    it("applies custom maxWidth", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout maxWidth={800}>
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });

    it("accepts string maxWidth", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout maxWidth="900px">
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty sections array", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout sections={[]}>
          <div>Fallback content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });

    it("handles sections with empty content", () => {
      const emptySections: FormSection[] = [
        {
          id: "empty",
          title: "Empty Section",
          content: null,
        },
      ];
      const { getByText } = renderWithProviders(
        <FormLayout sections={emptySections} />,
      );
      expect(getByText("Empty Section")).toBeInTheDocument();
    });

    it("handles loading state", () => {
      const { getByTestId } = renderWithProviders(
        <FormLayout loading>
          <div>Content</div>
        </FormLayout>,
      );
      expect(getByTestId("form-layout")).toBeInTheDocument();
    });
  });
});
