/// <reference types="vite/client" />

// Type declarations for gsap-trial premium plugins
declare module 'gsap-trial/SplitText' {
  export class SplitText {
    constructor(target: string | Element | Element[], vars?: SplitTextVars);
    chars: Element[];
    words: Element[];
    lines: Element[];
    revert(): void;
    split(vars?: SplitTextVars): void;
  }

  interface SplitTextVars {
    type?: string;
    charsClass?: string;
    wordsClass?: string;
    linesClass?: string;
    position?: string;
    tag?: string;
    wordDelimiter?: string;
    specialChars?: string[];
    reduceWhiteSpace?: boolean;
    charClass?: string;
    wordClass?: string;
    lineClass?: string;
  }

  export default SplitText;
}

declare module 'gsap-trial/ScrollSmoother' {
  export class ScrollSmoother {
    static create(vars?: ScrollSmootherVars): ScrollSmoother;
    static get(): ScrollSmoother | undefined;
    content(): Element;
    wrapper(): Element;
    scrollTop(value?: number): number;
    paused(value?: boolean): boolean;
    kill(): void;
    scrollTo(target: string | Element | number, smooth?: boolean, position?: string): void;
    effects(): Element[];
    refresh(soft?: boolean): void;
  }

  interface ScrollSmootherVars {
    wrapper?: string | Element;
    content?: string | Element;
    smooth?: number | boolean;
    effects?: boolean | string;
    smoothTouch?: number | boolean;
    normalizeScroll?: boolean;
    ignoreMobileResize?: boolean;
    onUpdate?: (self: ScrollSmoother) => void;
    onStop?: (self: ScrollSmoother) => void;
    onFocusIn?: (self: ScrollSmoother) => void;
  }

  export default ScrollSmoother;
}
