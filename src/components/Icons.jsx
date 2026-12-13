import React from 'react';

// Speak AI brand logo: sleek modern spiral / geometric vortex
export function SpeakLogo({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="12" cy="12" r="10" fill="#101116" />
      <path
        d="M12 6.5C8.96 6.5 6.5 8.96 6.5 12C6.5 13.9 7.46 15.58 8.92 16.57C9.33 16.85 9.88 16.71 10.12 16.28C10.36 15.86 10.19 15.31 9.77 15.03C8.72 14.33 8.04 13.16 8.04 12C8.04 9.81 9.81 8.04 12 8.04C14.19 8.04 15.96 9.81 15.96 12C15.96 12.82 15.53 13.56 14.88 14.03C14.47 14.33 14.37 14.89 14.67 15.31C14.98 15.72 15.54 15.81 15.95 15.51C17.02 14.73 17.5 13.43 17.5 12C17.5 8.96 15.04 6.5 12 6.5Z"
        fill="#FFFFFF"
      />
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

// Slack Brand Icon
export function SlackIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M5.04 10.8a2.52 2.52 0 1 1-2.52-2.52h2.52v2.52z" fill="#E01E5A"/>
      <path d="M6.3 10.8a2.52 2.52 0 0 1 5.04 0v6.3a2.52 2.52 0 1 1-5.04 0v-6.3z" fill="#E01E5A"/>
      <path d="M10.8 5.04a2.52 2.52 0 1 1-2.52-2.52v2.52h2.52z" fill="#36C5F0"/>
      <path d="M10.8 6.3a2.52 2.52 0 0 1 0 5.04H4.5a2.52 2.52 0 1 1 0-5.04h6.3z" fill="#36C5F0"/>
      <path d="M18.96 13.2a2.52 2.52 0 1 1 2.52 2.52h-2.52v-2.52z" fill="#2EB67D"/>
      <path d="M17.7 13.2a2.52 2.52 0 0 1-5.04 0V6.9a2.52 2.52 0 1 1 5.04 0v6.3z" fill="#2EB67D"/>
      <path d="M13.2 18.96a2.52 2.52 0 1 1 2.52 2.52v-2.52h-2.52z" fill="#ECB22E"/>
      <path d="M13.2 17.7a2.52 2.52 0 0 1 0-5.04h6.3a2.52 2.52 0 1 1 0 5.04h-6.3z" fill="#ECB22E"/>
    </svg>
  );
}

// Discord Brand Icon
export function DiscordIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="11" fill="#5865F2" />
      <path
        d="M17.15 7.64C16.14 7.17 15.06 6.83 13.93 6.64C13.8 6.87 13.65 7.18 13.55 7.42C12.35 7.24 11.16 7.24 9.98 7.42C9.88 7.18 9.73 6.87 9.6 6.64C8.47 6.83 7.39 7.17 6.38 7.64C4.34 10.66 3.79 13.6 4.07 16.5C5.42 17.5 6.74 18.11 8.03 18.51C8.35 18.07 8.64 17.6 8.89 17.1C8.42 16.92 7.98 16.7 7.56 16.44C7.67 16.36 7.78 16.27 7.88 16.19C10.51 17.41 13.49 17.41 16.08 16.19C16.19 16.28 16.29 16.36 16.4 16.44C15.98 16.7 15.53 16.92 15.07 17.1C15.32 17.6 15.61 18.07 15.93 18.51C17.23 18.11 18.55 17.5 19.9 16.5C20.22 13.16 19.34 10.25 17.15 7.64ZM9.36 14.54C8.58 14.54 7.94 13.83 7.94 12.95C7.94 12.08 8.56 11.36 9.36 11.36C10.16 11.36 10.8 12.08 10.78 12.95C10.78 13.83 10.15 14.54 9.36 14.54ZM14.64 14.54C13.86 14.54 13.22 13.83 13.22 12.95C13.22 12.08 13.84 11.36 14.64 11.36C15.44 11.36 16.08 12.08 16.06 12.95C16.06 13.83 15.44 14.54 14.64 14.54Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

// Gmail Icon
export function GmailIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 6.5C4 5.67 4.67 5 5.5 5H6.8L12 9.5L17.2 5H18.5C19.33 5 20 5.67 20 6.5V17.5C20 18.33 19.33 19 18.5 19H17V9.8L12 14.2L7 9.8V19H5.5C4.67 19 4 18.33 4 17.5V6.5Z" fill="#EA4335"/>
      <path d="M17 9.8V19H18.5C19.33 19 20 18.33 20 17.5V6.5L17 9.8Z" fill="#FBBC04"/>
      <path d="M4 6.5V17.5C4 18.33 4.67 19 5.5 19H7V9.8L4 6.5Z" fill="#34A853"/>
      <path d="M17 9.8L20 6.5L18.5 5H17.2L12 9.5L17 9.8Z" fill="#C5221F"/>
      <path d="M7 9.8L12 9.5L6.8 5H5.5L4 6.5L7 9.8Z" fill="#4285F4"/>
    </svg>
  );
}

// PDF Document Icon (Red)
export function PdfIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="6" fill="#F43F5E" />
      <path
        d="M7 6C6.45 6 6 6.45 6 7V17C6 17.55 6.45 18 7 18H17C17.55 18 18 17.55 18 17V9.5L14.5 6H7Z"
        fill="white"
        fillOpacity="0.2"
      />
      <text x="12" y="15" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
        PDF
      </text>
    </svg>
  );
}

// Google Docs / Word Icon (Blue)
export function DocIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="6" fill="#3B82F6" />
      <path d="M7 6H14L18 10V18H7V6Z" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M9 11H15M9 13.5H15M9 16H13" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Excel / Spreadsheet Icon (Green)
export function SheetIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="6" fill="#10B981" />
      <path d="M7 6H14L18 10V18H7V6Z" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M9.5 11.5L14.5 16.5M14.5 11.5L9.5 16.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// Microsoft Teams / Work Chat Icon (Purple/Indigo)
export function TeamsIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="11" fill="#4B53BC" />
      <path
        d="M14.5 9.5C15.33 9.5 16 8.83 16 8C16 7.17 15.33 6.5 14.5 6.5C13.67 6.5 13 7.17 13 8C13 8.83 13.67 9.5 14.5 9.5ZM14.5 10.5C13.3 10.5 11 11.1 11 12.3V14H18V12.3C18 11.1 15.7 10.5 14.5 10.5ZM9.5 9C10.6 9 11.5 8.1 11.5 7C11.5 5.9 10.6 5 9.5 5C8.4 5 7.5 5.9 7.5 7C7.5 8.1 8.4 9 9.5 9ZM9.5 10.2C8 10.2 5 11 5 12.5V14.5H11V12.5C11 11 8 10.2 9.5 10.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

// Apple Icon
export function AppleIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.42c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.72-.94 2.74 1.01.08 2.03-.5 2.64-1.24z"/>
    </svg>
  );
}

// Windows Icon
export function WindowsIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M3 5.48L10.5 4.43V11.5H3V5.48ZM10.5 12.5V19.57L3 18.52V12.5H10.5ZM11.5 4.29L21 3V11.5H11.5V4.29ZM21 12.5V21L11.5 19.71V12.5H21Z" />
    </svg>
  );
}

// X / Twitter Brand Icon
export function XIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

// LinkedIn Brand Icon
export function LinkedInIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.63 1.63 0 0 0 1.63-1.63c0-.9-.73-1.63-1.63-1.63a1.63 1.63 0 0 0-1.63 1.63c0 .9.73 1.63 1.63 1.63M7.86 18.5v-8.37H5.07v8.37h2.79z"/>
    </svg>
  );
}

// YouTube Brand Icon
export function YouTubeIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21.58 7.19a2.76 2.76 0 0 0-1.95-1.96C17.9 4.75 12 4.75 12 4.75s-5.9 0-7.63.48A2.76 2.76 0 0 0 2.42 7.2 28.75 28.75 0 0 0 2 12c0 1.6.14 3.22.42 4.81.27.99 1.04 1.76 1.95 1.96 1.73.48 7.63.48 7.63.48s5.9 0 7.63-.48a2.76 2.76 0 0 0 1.95-1.96c.28-1.59.42-3.21.42-4.81 0-1.6-.14-3.22-.42-4.81zM10 15.5v-7l6 3.5-6 3.5z"/>
    </svg>
  );
}
