/**
 * FormLayout component for consistent form structure and styling.
 */

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Alert,
  Box,
  Collapse,
  Divider,
  IconButton,
  Stack,
  styled,
  Typography,
} from "@mui/material";

import type { FormLayoutProps, FormLayoutVariant } from "./types";
import { useFormLayout } from "./useFormLayout";

// Styled form container
const FormContainer = styled("form", {
  shouldForwardProp: (prop) =>
    !["variant", "formMaxWidth"].includes(prop as string),
})<{ variant: FormLayoutVariant; formMaxWidth?: number | string }>(({
  theme,
  variant,
  formMaxWidth,
}) => {
  const widthMap = {
    standard: 600,
    compact: 400,
    wide: 800,
  };

  return {
    width: "100%",
    maxWidth: formMaxWidth ?? widthMap[variant],
    margin: "0 auto",
    padding: theme.spacing(3),
    [theme.breakpoints.down("sm")]: {
      padding: theme.spacing(2),
    },
  };
});

// Styled section header
const SectionHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: theme.spacing(2),
}));

// Styled expand icon
const ExpandIcon = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== "expanded",
})<{ expanded: boolean }>(({ theme, expanded }) => ({
  transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

/**
 * FormLayout component for creating consistent, accessible forms.
 *
 * @param props - Form layout configuration.
 * @returns Rendered form layout component.
 */
export function FormLayout({
  title,
  description,
  sections = [],
  children,
  variant = "standard",
  onSubmit,
  loading = false,
  error,
  footer,
  showDividers = true,
  maxWidth,
  className,
  testId = "form-layout",
}: FormLayoutProps) {
  const { collapsedSections, toggleSection, handleSubmit } = useFormLayout({
    sections,
    onSubmit,
    loading,
  });

  return (
    <FormContainer
      variant={variant}
      formMaxWidth={maxWidth}
      onSubmit={handleSubmit}
      className={className}
      data-testid={testId}
      noValidate
    >
      <Stack spacing={3}>
        {/* Form header */}
        {(title ?? description) && (
          <Box>
            {title && (
              <Typography variant="h5" component="h2" gutterBottom>
                {title}
              </Typography>
            )}
            {description && (
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            )}
          </Box>
        )}

        {/* Global error message */}
        {error && (
          <Alert severity="error" data-testid={`${testId}-error`}>
            {error}
          </Alert>
        )}

        {/* Form sections */}
        {sections.length > 0 ? (
          <Stack spacing={3} divider={showDividers ? <Divider /> : undefined}>
            {sections.map((section) => {
              const isCollapsed = collapsedSections.has(section.id);
              const isCollapsible = section.collapsible ?? false;

              return (
                <Box
                  key={section.id}
                  data-testid={`${testId}-section-${section.id}`}
                >
                  {/* Section header */}
                  {(section.title ?? section.description) && (
                    <SectionHeader>
                      <Box flex={1}>
                        {section.title && (
                          <Typography
                            variant="h6"
                            component="h3"
                            gutterBottom={!!section.description}
                          >
                            {section.title}
                          </Typography>
                        )}
                        {section.description && (
                          <Typography variant="body2" color="text.secondary">
                            {section.description}
                          </Typography>
                        )}
                      </Box>
                      {isCollapsible && (
                        <ExpandIcon
                          expanded={!isCollapsed}
                          onClick={() => toggleSection(section.id)}
                          aria-label={
                            isCollapsed ? "Expand section" : "Collapse section"
                          }
                          data-testid={`${testId}-section-${section.id}-toggle`}
                        >
                          <ExpandMoreIcon />
                        </ExpandIcon>
                      )}
                    </SectionHeader>
                  )}

                  {/* Section content */}
                  <Collapse in={!isCollapsed} timeout="auto">
                    <Box>{section.content}</Box>
                  </Collapse>
                </Box>
              );
            })}
          </Stack>
        ) : (
          // Direct children
          children
        )}

        {/* Form footer (action buttons) */}
        {footer && (
          <Box mt={2} data-testid={`${testId}-footer`}>
            {footer}
          </Box>
        )}
      </Stack>
    </FormContainer>
  );
}
