// This is a global script file. Declarations here are available project-wide without import.

// FIX: Add a triple-slash directive to reference React types.
// This is needed for the JSX namespace augmentation to correctly find `React.DetailedHTMLProps`.
/// <reference types="react" />

// Augment the JSX namespace for custom elements from Model-Viewer and A-Frame/AR.js
declare global {
  // qr-code-styling library is loaded via CDN
  const QRCodeStyling: any;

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
      // Add types for A-Frame elements used by AR.js
      'a-scene': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { [key: string]: any };
      'a-entity': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { [key: string]: any };
      'a-camera': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { [key: string]: any };
      'a-marker': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { [key: string]: any };
    }
  }
}

// FIX: Add an empty export to ensure this file is treated as a module,
// which is required for global augmentations.
export {};
