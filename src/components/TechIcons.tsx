"use client";

import {
  Boxes,
  Cpu,
  GitBranch,
  Lightbulb,
  Sparkles,
  Terminal,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = "h-6 w-6" }: TechIconProps) {
  switch (iconKey) {
    case "c":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="#8686AC"
            strokeWidth="1.75"
            fill="#272757"
          />
          <path
            d="M15.4 9.5C14.6 8.6 13.4 8.1 12.1 8.1C9.7 8.1 8.1 9.8 8.1 12C8.1 14.2 9.7 15.9 12.1 15.9C13.4 15.9 14.6 15.4 15.4 14.5"
            stroke="#F4F5FB"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="#8686AC"
            strokeWidth="1.75"
            fill="#272757"
          />
          <path
            d="M12.2 9.4C11.5 8.7 10.6 8.3 9.6 8.3C7.7 8.3 6.3 9.9 6.3 12C6.3 14.1 7.7 15.7 9.6 15.7C10.6 15.7 11.5 15.3 12.2 14.6"
            stroke="#F4F5FB"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M14.2 12H16.4M15.3 10.9V13.1" stroke="#A5B4FC" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.3 12H19.5M18.4 10.9V13.1" stroke="#A5B4FC" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 3C8.8 3 9 4.4 9 5.5V7.5H12.2V8.5H7.2C5.2 8.5 4 10 4 12C4 14 5.1 15.5 7 15.5H8.5V13.2C8.5 11.4 9.9 10.2 11.8 10.2H14.8C16 10.2 17 9.2 17 8V5.5C17 3.9 15.5 3 11.9 3Z"
            fill="#60A5FA"
          />
          <path
            d="M12.1 21C15.2 21 15 19.6 15 18.5V16.5H11.8V15.5H16.8C18.8 15.5 20 14 20 12C20 10 18.9 8.5 17 8.5H15.5V10.8C15.5 12.6 14.1 13.8 12.2 13.8H9.2C8 13.8 7 14.8 7 16V18.5C7 20.1 8.5 21 12.1 21Z"
            fill="#FBBF24"
          />
          <circle cx="10.2" cy="5.5" r="0.8" fill="#0F0E47" />
          <circle cx="13.8" cy="18.5" r="0.8" fill="#0F0E47" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#FACC15" />
          <path
            d="M10.5 11.5V16C10.5 17.2 9.8 17.8 8.7 17.8C7.9 17.8 7.3 17.4 7 16.9M14 16.8C14.4 17.4 15.2 17.8 16.1 17.8C17.2 17.8 17.9 17.2 17.9 16.3C17.9 15.4 17.2 15 15.9 14.5C14.7 14 14.1 13.6 14.1 12.7C14.1 11.8 14.8 11.2 15.9 11.2C16.7 11.2 17.3 11.5 17.7 12"
            stroke="#0F0E47"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z" fill="#F97316" fillOpacity="0.9" />
          <path d="M16 7.5H8.5L8.8 11H15.5L15 15.6L12 16.5L9 15.6L8.8 13.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z" fill="#3B82F6" fillOpacity="0.9" />
          <path d="M8 7.5H16L15.4 11.5H9.2M15.2 11.5L14.8 15.6L12 16.5L9.2 15.6L9 13.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.6 7.3 7 10C7.9 8.7 9 8.2 10.3 8.5C11.1 8.7 11.6 9.3 12.2 9.9C13.2 10.9 14.3 12 16.8 12C19.5 12 21.2 10.7 21.8 8C20.9 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.5 6 12 6ZM7.2 12C4.5 12 2.8 13.3 2.2 16C3.1 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.5 18 12 18C14.7 18 16.4 16.7 17 14C16.1 15.3 15 15.8 13.7 15.5C12.9 15.3 12.4 14.7 11.8 14.1C10.8 13.1 9.7 12 7.2 12Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#090830" stroke="#8686AC" strokeWidth="1.4" />
          <path d="M8.5 16V8.5L16.8 18.5" stroke="#F4F5FB" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.5" stroke="#F4F5FB" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#14532D" stroke="#4ADE80" strokeWidth="1.2" />
          <path d="M10.5 6.5V15.2C9.3 15.5 8.3 15.2 7.8 14.5C7.3 13.8 7.3 12.6 7.8 11.8C8.3 11 9.4 10.7 10.5 11" stroke="#ECFDF5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.5 10.5V15.5C14.5 17 13.7 17.8 12.5 18.2" stroke="#ECFDF5" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="14.5" cy="7.5" r="0.9" fill="#4ADE80" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
            fill="#14532D"
            fillOpacity="0.65"
            stroke="#4ADE80"
            strokeWidth="1.6"
          />
          <path
            d="M9.5 14.5V9.5L14.5 14.5V9.5"
            stroke="#BBF7D0"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#272757" stroke="#8686AC" strokeWidth="1.4" />
          <path d="M6.5 14.5L10.5 9.5M6.5 9.5L10.5 14.5M13 12H17.5C17.5 10.4 16.5 9.4 15.2 9.4C13.9 9.4 13 10.5 13 12C13 13.6 13.9 14.6 15.4 14.6C16.2 14.6 16.9 14.3 17.3 13.9" stroke="#F4F5FB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#38BDF8" strokeWidth="1.6" fill="#272757" />
          <path d="M5 6.5V12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12V6.5" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M5 12V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V12" stroke="#F59E0B" strokeWidth="1.6" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#60A5FA" strokeWidth="1.6" fill="#272757" />
          <path d="M5 6.5V12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12V6.5" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M5 12V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V12" stroke="#93C5FD" strokeWidth="1.6" />
        </svg>
      );
    case "git":
      return <GitBranch className={`${className} text-orange-400`} aria-hidden="true" />;
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-[#F4F5FB]`} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M16.5 3.5L20.5 5.4V18.6L16.5 20.5L8.2 13.3L4.8 15.9L3.5 14.8V9.2L4.8 8.1L8.2 10.7L16.5 3.5Z" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.5 3.5V20.5" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );
    case "antigravity":
      return <Sparkles className={`${className} text-indigo-300`} aria-hidden="true" />;
    case "pycharm":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#1E293B" stroke="#4ADE80" strokeWidth="1.4" />
          <path d="M7.5 16.5H12.5" stroke="#F4F5FB" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 12V7.5H9.8C10.7 7.5 11.3 8.1 11.3 8.9C11.3 9.7 10.7 10.3 9.8 10.3H7.5" stroke="#4ADE80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 11.5C15.9 12.1 15.1 12.3 14.3 12C13.3 11.7 12.8 10.8 12.8 9.7C12.8 8.5 13.5 7.5 14.8 7.5C15.5 7.5 16.1 7.8 16.5 8.3" stroke="#FACC15" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 3.5H12V9H9C7.5 9 6.3 7.8 6.3 6.25C6.3 4.7 7.5 3.5 9 3.5Z" fill="#F87171" />
          <path d="M12 3.5H15C16.5 3.5 17.7 4.7 17.7 6.25C17.7 7.8 16.5 9 15 9H12V3.5Z" fill="#FB923C" />
          <path d="M9 9H12V14.5H9C7.5 14.5 6.3 13.3 6.3 11.75C6.3 10.2 7.5 9 9 9Z" fill="#A78BFA" />
          <circle cx="14.8" cy="11.75" r="2.75" fill="#38BDF8" />
          <path d="M9 14.5H12V17.25C12 18.8 10.8 20 9.25 20C7.7 20 6.3 18.8 6.3 17.25C6.3 15.7 7.5 14.5 9 14.5Z" fill="#34D399" />
        </svg>
      );
    case "oop":
      return <Boxes className={`${className} text-indigo-300`} aria-hidden="true" />;
    case "dsa":
      return <Cpu className={`${className} text-sky-300`} aria-hidden="true" />;
    case "cp":
      return <Terminal className={`${className} text-emerald-300`} aria-hidden="true" />;
    case "logic":
    default:
      return <Lightbulb className={`${className} text-amber-300`} aria-hidden="true" />;
  }
}
