import 'react';

// The taste kit reads its layout from CSS custom properties set inline (--h, --fit-max, --ax ...).
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
