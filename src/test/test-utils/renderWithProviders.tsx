import { CssBaseline, ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  render,
  type RenderOptions,
  type RenderResult,
} from "@testing-library/react";
import { type ReactElement, type ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";

import type { ThemeMode } from "@/store";
import { createAppTheme } from "@/theme";

type WrapperComponent = (props: { children: ReactNode }) => ReactElement | null;

/** Configuration for `renderWithProviders()` behaviour. */
export interface RenderWithProvidersOptions {
  /** Optional React Query client used for the test harness. */
  queryClient?: QueryClient;
  /** Component that wraps the default providers for additional test setup. */
  wrapper?: WrapperComponent;
  /** Additional render options to pass to React Testing Library. */
  renderOptions?: Omit<RenderOptions, "wrapper">;
  /** Theme mode applied to the rendered tree. */
  themeMode?: ThemeMode;
}

function createDefaultQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
}

/**
 * Render a React element with the shared providers (theme, React Query, optional wrappers).
 *
 * @param ui - Component under test.
 * @param options - Overrides for query client and render behaviour.
 * @returns Result of React Testing Library `render()`.
 */
export function renderWithProviders(
  ui: ReactElement,
  {
    queryClient = createDefaultQueryClient(),
    wrapper: ExtraWrapper,
    renderOptions,
    themeMode = "light",
  }: RenderWithProvidersOptions = {},
): RenderResult {
  function Providers({ children }: { children: ReactNode }) {
    const theme = createAppTheme(themeMode);

    if (ExtraWrapper) {
      return (
        <ExtraWrapper>
          <MemoryRouter>
            <QueryClientProvider client={queryClient}>
              <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
              </ThemeProvider>
            </QueryClientProvider>
          </MemoryRouter>
        </ExtraWrapper>
      );
    }

    return (
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </QueryClientProvider>
      </MemoryRouter>
    );
  }

  return render(ui, { wrapper: Providers, ...renderOptions });
}
