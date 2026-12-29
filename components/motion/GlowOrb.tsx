interface GlowOrbProps {
  className?: string;
  size?: number;
}

/**
 * Renders nothing.
 *
 * This used to be a blurred purple radial gradient that pulsed on an eight
 * second loop behind the headings. It was decoration standing in for a design
 * idea, and it is the single most recognisable tell of a generated layout, so
 * it is gone. The hero keeps its wireframe scene, which is deliberate motion
 * and is already disabled on small screens and under prefers-reduced-motion.
 *
 * The component and its call sites are kept rather than ripped out, so the
 * change is one file to review and one file to revert.
 */
export function GlowOrb({}: GlowOrbProps) {
  return null;
}
