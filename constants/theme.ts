import {
  MD3DarkTheme,
  MD3LightTheme,
  configureFonts,
  type MD3Theme,
} from "react-native-paper";

const make = (
  family: string,
  weight: "400" | "700",
  fontSize: number,
  lineHeight: number,
  letterSpacing = 0
) => ({
  fontFamily: family,
  fontWeight: weight,
  fontSize,
  lineHeight,
  letterSpacing,
});

const fontConfig = {
  displayLarge: make("ComicNeue_700Bold", "700", 57, 64),
  displayMedium: make("ComicNeue_700Bold", "700", 45, 52),
  displaySmall: make("ComicNeue_700Bold", "700", 36, 44),

  headlineLarge: make("ComicNeue_700Bold", "700", 32, 40),
  headlineMedium: make("ComicNeue_700Bold", "700", 28, 36),
  headlineSmall: make("ComicNeue_700Bold", "700", 24, 32),

  titleLarge: make("ComicNeue_700Bold", "700", 22, 28),
  titleMedium: make("ComicNeue_700Bold", "700", 16, 24, 0.1),
  titleSmall: make("ComicNeue_700Bold", "700", 14, 20, 0.1),

  labelLarge: make("ComicNeue_700Bold", "700", 14, 20, 0.1),
  labelMedium: make("ComicNeue_400Regular", "400", 12, 16, 0.5),
  labelSmall: make("ComicNeue_400Regular", "400", 11, 16, 0.5),

  bodyLarge: make("ComicNeue_400Regular", "400", 16, 24),
  bodyMedium: make("ComicNeue_400Regular", "400", 14, 20),
  bodySmall: make("ComicNeue_400Regular", "400", 12, 16),
};

const fonts = configureFonts({ config: fontConfig });

export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 12,
  fonts,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#FF8A00",
    onPrimary: "#FFFFFF",
    primaryContainer: "#FFD9B3",
    onPrimaryContainer: "#3B1F00",

    secondary: "#FFB703",
    onSecondary: "#3B2A00",
    secondaryContainer: "#FFE08A",
    onSecondaryContainer: "#3B2A00",

    tertiary: "#FF6D00",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#FFD0B0",
    onTertiaryContainer: "#3B1A00",

    error: "#BA1A1A",
    onError: "#FFFFFF",
    errorContainer: "#FFDAD6",
    onErrorContainer: "#410002",

    background: "#FFFFFF",
    onBackground: "#1C1B1F",
    surface: "#FFFFFF",
    onSurface: "#1C1B1F",
    surfaceVariant: "#F3E6DC",
    onSurfaceVariant: "#52443A",

    outline: "#857468",
    outlineVariant: "#D8C2B2",

    inverseSurface: "#313033",
    inverseOnSurface: "#F4EFF4",
    inversePrimary: "#FFB86B",

    shadow: "#000000",
    scrim: "#000000",
    surfaceDisabled: "rgba(28,27,31,0.12)",
    onSurfaceDisabled: "rgba(28,27,31,0.38)",
    backdrop: "rgba(28,27,31,0.4)",

    elevation: { ...MD3LightTheme.colors.elevation },
  },
};

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  roundness: 12,
  fonts,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#FFB86B",
    onPrimary: "#4A2800",
    primaryContainer: "#6B3A00",
    onPrimaryContainer: "#FFD9B3",

    secondary: "#FFD54F",
    onSecondary: "#3B2A00",
    secondaryContainer: "#5C4600",
    onSecondaryContainer: "#FFE08A",

    tertiary: "#FF9E80",
    onTertiary: "#4A1800",
    tertiaryContainer: "#6B2A00",
    onTertiaryContainer: "#FFD0B0",

    error: "#FFB4AB",
    onError: "#690005",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",

    background: "#121212",
    onBackground: "#E6E1E5",
    surface: "#121212",
    onSurface: "#E6E1E5",
    surfaceVariant: "#52443A",
    onSurfaceVariant: "#D8C2B2",

    outline: "#A08C7D",
    outlineVariant: "#52443A",

    inverseSurface: "#E6E1E5",
    inverseOnSurface: "#313033",
    inversePrimary: "#FF8A00",

    shadow: "#000000",
    scrim: "#000000",
    surfaceDisabled: "rgba(230,225,229,0.12)",
    onSurfaceDisabled: "rgba(230,225,229,0.38)",
    backdrop: "rgba(0,0,0,0.4)",

    elevation: { ...MD3DarkTheme.colors.elevation },
  },
};
