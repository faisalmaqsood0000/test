import React from 'react';

interface IconProps {
  className?: string;
}

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16.002 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.74 12.74 0 0 0 6.22 1.62h.01c7.06 0 12.8-5.74 12.8-12.79 0-3.42-1.33-6.63-3.75-9.05A12.71 12.71 0 0 0 16.002 3.2Zm0 23.33h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.91 1.02 1.04-3.81-.25-.4a10.56 10.56 0 0 1-1.63-5.63c0-5.86 4.77-10.63 10.63-10.63 2.84 0 5.51 1.11 7.51 3.12a10.55 10.55 0 0 1 3.11 7.51c0 5.86-4.77 10.63-10.69 10.63Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

export const PayPalIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M7.6 19.6H5.1a.6.6 0 0 1-.59-.7L6.7 5.2A1.4 1.4 0 0 1 8.08 4h5.35c2.95 0 4.85 1.44 4.44 4.18-.44 2.94-2.53 4.44-5.44 4.44H9.9l-.97 6.38a.7.7 0 0 1-.7.6H7.6Z"
      fill="#0070BA"
    />
    <path
      d="M10.1 21H7.9a.55.55 0 0 1-.54-.64l1.75-11.2a1.1 1.1 0 0 1 1.08-.92h4.25c2.55 0 4.2 1.2 3.84 3.58-.38 2.52-2.16 3.82-4.7 3.82h-2.15l-.73 4.78a.7.7 0 0 1-.6.58Z"
      fill="#00A1E4"
      fillOpacity="0.92"
    />
  </svg>
);

export const BankTransferIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M3 9.5 12 4l9 5.5H3Z"
      fill="#d30707"
      stroke="#ff6b6b"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M5.5 11.5v6M9.8 11.5v6M14.2 11.5v6M18.5 11.5v6"
      stroke="#ffffff"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M3 19.5h18" stroke="#e5e5e5" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const BitcoinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="12" cy="12" r="10" fill="#F7931A" />
    <path
      d="M14.9 10.6c.24-1.56-.95-2.4-2.57-2.96l.53-2.1-1.28-.32-.51 2.05c-.34-.08-.68-.16-1.03-.24l.52-2.06-1.28-.32-.53 2.1c-.28-.06-.55-.13-.82-.19l-1.77-.44-.34 1.37s.95.22.93.23c.52.13.61.47.6.74l-.6 2.4c.04.01.08.02.13.04l-.13-.03-.84 3.36c-.06.16-.22.4-.59.31.01.02-.93-.23-.93-.23l-.64 1.47 1.67.42c.31.08.61.16.91.23l-.53 2.13 1.28.32.53-2.1c.35.1.69.18 1.02.27l-.52 2.09 1.28.32.53-2.12c2.18.41 3.82.25 4.51-1.72.56-1.59-.03-2.51-1.18-3.11.84-.19 1.47-.75 1.64-1.9Zm-2.94 4.12c-.4 1.59-3.09.73-3.96.51l.71-2.83c.87.22 3.66.65 3.25 2.32Zm.4-4.14c-.36 1.45-2.59.71-3.32.53l.64-2.57c.73.18 3.05.52 2.68 2.04Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const UsdtIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="12" cy="12" r="10" fill="#26A17B" />
    <path
      d="M7.2 7.2h9.6v2.1h-3.65v1.62c2.38.12 4.18.61 4.18 1.22 0 .61-1.8 1.1-4.18 1.22v4.14h-2.3v-4.14c-2.38-.12-4.18-.61-4.18-1.22 0-.61 1.8-1.1 4.18-1.22V9.3H7.2V7.2Zm4.8 5.23c2.15 0 3.74-.32 3.74-.64 0-.31-1.59-.63-3.74-.63-2.15 0-3.74.32-3.74.63 0 .32 1.59.64 3.74.64Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const EthereumIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="12" cy="12" r="10" fill="#627EEA" />
    <path d="M12 5.2 7.7 12.2 12 14.7l4.3-2.5L12 5.2Z" fill="#FFFFFF" fillOpacity="0.95" />
    <path d="M12 15.6 7.7 13.1 12 19.1l4.3-6L12 15.6Z" fill="#FFFFFF" fillOpacity="0.8" />
  </svg>
);
