export function MascotIcon({ size = 32, className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="JomnesHub logo"
      height={size}
      style={{ height: size, width: 'auto', display: 'block' }}
      className={className}
    />
  );
}

export function HomeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function BookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 6h10" />
      <path d="M6 10h10" />
    </svg>
  );
}

export function SearchIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function FolderIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function PlusIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function EditIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

export function TrashIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

export function SparklesIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

export function ChatIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function MonitorIllustration({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="26" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
      <path d="M12 16H22" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 21H18" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
      <circle cx="31" cy="21" r="5" fill="#38BDF8" />
      <path d="M18 34L14 40H34L30 34" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="40" x2="36" y2="40" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function CardIllustrations({ type = 'purple', size = 56 }) {
  if (type === 'yellow') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="#FEF08A" />
        <path d="M18 42C23 39 29 40 32 43C35 40 41 39 46 42V23C41 20 35 21 32 24C29 21 23 20 18 23V42Z" fill="#FFFFFF" stroke="#854D0E" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="32" y1="24" x2="32" y2="43" stroke="#854D0E" strokeWidth="2" />
        <line x1="22" y1="28" x2="28" y2="28" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="33" x2="28" y2="33" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="28" x2="42" y2="28" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'green') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="#BBF7D0" />
        <rect x="22" y="18" width="24" height="30" rx="4" fill="#FFFFFF" stroke="#166534" strokeWidth="2.5" />
        <rect x="18" y="22" width="24" height="26" rx="4" fill="#DCFCE7" stroke="#166534" strokeWidth="2" />
        <path d="M24 20V15C24 13.9 24.9 13 26 13H30C31.1 13 32 13.9 32 15V20" stroke="#166534" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  if (type === 'blue') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="16" fill="#BAE6FD" />
        <rect x="18" y="20" width="28" height="20" rx="3" fill="#FFFFFF" stroke="#075985" strokeWidth="2.5" />
        <circle cx="25" cy="27" r="2.5" fill="#38BDF8" />
        <line x1="32" y1="26" x2="40" y2="26" stroke="#075985" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="32" x2="38" y2="32" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        <path d="M28 40L24 45H40L36 40" stroke="#075985" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  // default purple
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="16" fill="#E9D5FF" />
      <path d="M20 23C20 19.7 22.7 17 26 17H38C41.3 17 44 19.7 44 23V31C44 34.3 41.3 37 38 37H32L24 43V37H26" fill="#FFFFFF" stroke="#581C87" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="28" cy="27" r="2" fill="#7E22CE" />
      <circle cx="34" cy="27" r="2" fill="#7E22CE" />
      <circle cx="40" cy="27" r="2" fill="#7E22CE" />
    </svg>
  );
}

