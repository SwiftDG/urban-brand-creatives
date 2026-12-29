export const colors = {
  black: "#000000",
  white: "#FFFFFF",
  ink: "#13171A",
  mossDeep: "#1E3B33",
  mossMid: "#366054",
  mossDark: "#122821",
  bone: "#EFEADF",
  clay: "#B5502C",
  clayDark: "#8E3C1F",
  offWhite: "#FAF8F3",
  stone: "#857F73",
  stoneLight: "#D7D1C4",
} as const;

export const fonts = {
  display: "var(--font-dm-serif-display)",
  body: "var(--font-inter)",
  accent: "var(--font-cormorant-garamond)",
} as const;

export const layout = {
  maxWidth: "1280px",
  columns: 12,
  sidePaddingDesktop: "80px",
  sectionGap: "120px",
} as const;

export const radius = {
  none: "0px",
  button: "4px",
  card: "8px",
} as const;

export type ColorToken = keyof typeof colors;
