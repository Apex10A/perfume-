/** Generic chat-bubble icon for WhatsApp links (decorative). */
export function ChatIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 19.5 5.3 16A8 8 0 1 1 8 18.7L4 19.5Z"
      />
      <path strokeLinecap="round" d="M9 11.5h.01M12 11.5h.01M15 11.5h.01" strokeWidth="2.4" />
    </svg>
  );
}
