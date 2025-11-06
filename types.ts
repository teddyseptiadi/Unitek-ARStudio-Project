import React from 'react';

// FIX: This file is now a module to allow for global namespace augmentation.
// This makes the 'QRCodeStyling' type and the custom 'model-viewer' JSX element
// available globally. The ThreeDModel interface is also made global.

// FIX: Reverted file to a global script to make declarations globally available
// without imports, resolving issues with JSX namespace augmentation.

// qr-code-styling library is loaded via CDN
declare const QRCodeStyling: any;

interface ThreeDModel {
  id: string;
  name: string;
  thumbnail: string;
  url: string;
  iosUrl?: string; // For USDZ format for iOS Quick Look
}

namespace JSX {
  interface IntrinsicElements {
    'model-viewer': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src: string;
        'ios-src'?: string;
        alt: string;
        ar?: boolean;
        'ar-modes'?: string;
        'camera-controls'?: boolean;
        'auto-rotate'?: boolean;
        'shadow-intensity'?: string;
        style?: React.CSSProperties;
        'poster'?: string;
      },
      HTMLElement
    >;
  }
}

// This empty export is crucial to ensure that this file is treated as a module
// and that the `declare global` block is correctly processed.
// export {}; // Removed to convert this file to a global script.