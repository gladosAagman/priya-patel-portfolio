declare module "@/components/reactbits/ScrollExpand.jsx" {
  import type { ComponentType, CSSProperties, ReactNode } from "react";
  const ScrollExpand: ComponentType<{
    src?: string;
    mediaType?: "image" | "video";
    poster?: string;
    alt?: string;
    title?: string;
    scrollHint?: string;
    startWidth?: number;
    startHeight?: number;
    startRadius?: number;
    endRadius?: number;
    mediaZoom?: number;
    scrollDistance?: number;
    holdDistance?: number;
    smoothing?: number;
    overlayScrim?: number;
    useWindowScroll?: boolean;
    enabled?: boolean;
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
  }>;
  export default ScrollExpand;
}

declare module "@/components/reactbits/SwarmCursor.jsx" {
  import type { ComponentType, CSSProperties, ReactNode } from "react";
  const SwarmCursor: ComponentType<{
    color?: string;
    accentColor?: string;
    count?: number;
    size?: number;
    merge?: number;
    glow?: number;
    opacity?: number;
    spread?: number;
    separation?: number;
    speed?: number;
    wander?: number;
    trail?: number;
    scatterOnClick?: boolean;
    enabled?: boolean;
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
  }>;
  export default SwarmCursor;
}

declare module "@/components/reactbits/ShapeBlur.jsx" {
  import type { ComponentType } from "react";
  const ShapeBlur: ComponentType<{
    className?: string;
    variation?: number;
    pixelRatioProp?: number;
    shapeSize?: number;
    roundness?: number;
    borderSize?: number;
    circleSize?: number;
    circleEdge?: number;
  }>;
  export default ShapeBlur;
}
declare module "@/components/reactbits/ParticleText.jsx" {
  import type { ComponentType, CSSProperties } from "react";
  const ParticleText: ComponentType<{
    text?: string;
    particleSize?: number;
    density?: number;
    color?: string;
    highlightColor?: string;
    scatter?: number;
    gatherDuration?: number;
    stagger?: number;
    pointerRepel?: number;
    repelRadius?: number;
    idleDrift?: number;
    trigger?: "mount" | "hover" | "click";
    fontSize?: number | string;
    fontWeight?: number | string;
    fontFamily?: string;
    glow?: boolean;
    className?: string;
    style?: CSSProperties;
  }>;
  export default ParticleText;
}

declare module "@/components/reactbits/LogoLoop.jsx" {
  import type { ComponentType, CSSProperties, Key, ReactNode } from "react";
  export type LogoItem = {
    node?: ReactNode;
    src?: string;
    alt?: string;
    title?: string;
    href?: string;
    ariaLabel?: string;
  };
  const LogoLoop: ComponentType<{
    logos: LogoItem[];
    speed?: number;
    direction?: "left" | "right" | "up" | "down";
    width?: number | string;
    logoHeight?: number;
    gap?: number;
    pauseOnHover?: boolean;
    hoverSpeed?: number;
    fadeOut?: boolean;
    fadeOutColor?: string;
    scaleOnHover?: boolean;
    renderItem?: (item: LogoItem, key: Key) => ReactNode;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
  }>;
  export default LogoLoop;
}

declare module "@/components/reactbits/WebThreads.jsx" {
  import type { ComponentType } from "react";
  const WebThreads: ComponentType<{
    color1?: string;
    color2?: string;
    color3?: string;
    speed?: number;
    threadCount?: number;
    frequency?: number;
    spread?: number;
    taper?: number;
    position?: number;
    fanMode?: "center" | "left" | "right";
    glow?: number;
    falloff?: number;
    thickness?: number;
    brightness?: number;
    opacity?: number;
    mirror?: boolean;
    shimmer?: boolean;
    grain?: boolean;
    grainIntensity?: number;
    mouseInteraction?: boolean;
    mouseStrength?: number;
    className?: string;
  }>;
  export default WebThreads;
}

declare module "@/components/reactbits/ScrollStack.jsx" {
  import type { ComponentType, ReactNode } from "react";
  export const ScrollStackItem: ComponentType<{ children?: ReactNode; itemClassName?: string }>;
  const ScrollStack: ComponentType<{
    children?: ReactNode;
    className?: string;
    itemDistance?: number;
    itemScale?: number;
    itemStackDistance?: number;
    stackPosition?: string;
    scaleEndPosition?: string;
    baseScale?: number;
    scaleDuration?: number;
    rotationAmount?: number;
    blurAmount?: number;
    useWindowScroll?: boolean;
    useLenis?: boolean;
    onStackComplete?: () => void;
  }>;
  export default ScrollStack;
}
