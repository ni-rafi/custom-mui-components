/**
 * Custom hook for FormLayout component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

import type { FormSection } from "./types";

interface UseFormLayoutProps {
  sections?: FormSection[];
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void | Promise<void>;
  loading?: boolean;
}

interface UseFormLayoutReturn {
  collapsedSections: Set<string>;
  toggleSection: (sectionId: string) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isSubmitDisabled: boolean;
}

/**
 * Hook to manage form layout state and interactions.
 *
 * @param props - Form layout configuration.
 * @returns Form layout state and handlers.
 */
export function useFormLayout({
  sections = [],
  onSubmit,
  loading = false,
}: UseFormLayoutProps): UseFormLayoutReturn {
  // Track collapsed sections
  const initialCollapsed = useMemo(() => {
    const collapsed = new Set<string>();
    sections.forEach((section) => {
      if (section.collapsible && section.defaultCollapsed) {
        collapsed.add(section.id);
      }
    });
    return collapsed;
  }, [sections]);

  const [collapsedSections, setCollapsedSections] =
    useState<Set<string>>(initialCollapsed);

  // Toggle section collapse state
  const toggleSection = useCallback((sectionId: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!loading && onSubmit) {
        void onSubmit(event);
      }
    },
    [loading, onSubmit],
  );

  // Determine if submit should be disabled
  const isSubmitDisabled = useMemo(() => loading, [loading]);

  return {
    collapsedSections,
    toggleSection,
    handleSubmit,
    isSubmitDisabled,
  };
}
