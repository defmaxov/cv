import { Grid, type Breakpoint, type ThemeConfig } from "antd";

const { useBreakpoint } = Grid;

const responsiveTokens: Record<Breakpoint, ThemeConfig["token"]> = {
  xs: {
    fontSize: 14,
    fontSizeHeading1: 18,
    padding: 8,
  },
  sm: {
    fontSize: 14,
    fontSizeHeading1: 20,
    padding: 16,
  },
  md: {
    fontSize: 14,
    fontSizeHeading1: 22,
    padding: 24,
  },
  lg: {
    fontSize: 14,
    fontSizeHeading1: 24,
    padding: 32,
  },
  xl: {
    fontSize: 14,
    fontSizeHeading1: 28,
    padding: 40,
  },
  xxl: {
    fontSize: 16,
    fontSizeHeading1: 32,
    padding: 64,
  },
};

const useBPToken = () => {
  const screens = useBreakpoint();

  const currentBp: Breakpoint =
    (screens.xxl && "xxl") ||
    (screens.xl && "xl") ||
    (screens.lg && "lg") ||
    (screens.md && "md") ||
    (screens.sm && "sm") ||
    "xs";

  return responsiveTokens[currentBp];
};

export default useBPToken;
