import React, { useEffect, useRef } from 'react';
// FIX: Import 'types.ts' to make global types available.
import '../types';

interface QRCodeProps {
  url: string;
}

const QRCode: React.FC<QRCodeProps> = ({ url }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && url) {
      // Clear any existing QR code to prevent duplicates on re-render
      ref.current.innerHTML = '';

      const qrCodeInstance = new QRCodeStyling({
          width: 256,
          height: 256,
          data: url,
          margin: 0,
          image: "https://static.vecteezy.com/system/resources/previews/009/398/998/original/ar-icon-in-circle-augmented-reality-logo-vector.jpg",
          dotsOptions: {
            color: '#ffffff',
            type: 'rounded',
          },
          backgroundOptions: {
            color: '#111827', // bg-gray-900
          },
          imageOptions: {
            crossOrigin: 'anonymous',
            margin: 8,
            imageSize: 0.4,
          },
          cornersSquareOptions: {
            color: '#4f46e5', // indigo-600
            type: 'extra-rounded'
          },
          cornersDotOptions: {
              color: '#4338ca', // indigo-700
              type: 'dot'
          }
      });
      qrCodeInstance.append(ref.current);
    }
  }, [url]);

  return <div ref={ref} className="transition-all duration-500 ease-in-out transform hover:scale-105" />;
};

export default QRCode;
