export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919948954545"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-6 right-6 z-[9999]
        h-14 w-14 rounded-full
        flex items-center justify-center
        bg-gradient-to-br from-pink-500 to-pink-600
        shadow-lg shadow-pink-500/50
        transition-all duration-300
        hover:scale-110 hover:shadow-pink-600/70
      "
      aria-label="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 text-white"
        fill="currentColor"
      >
        <path d="M19.11 17.34c-.29-.14-1.71-.84-1.97-.94-.26-.1-.45-.14-.64.14-.19.29-.74.94-.9 1.13-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.31-1.43-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.12-.59.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.13-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.44s1.03 2.83 1.17 3.03c.14.19 2.03 3.1 4.92 4.35.69.3 1.22.48 1.64.61.69.22 1.32.19 1.82.12.56-.08 1.71-.7 1.95-1.38.24-.69.24-1.27.17-1.38-.07-.12-.26-.19-.55-.33z" />
        <path d="M16 2.67A13.33 13.33 0 0 0 4.47 23.9L3 29l5.25-1.38A13.33 13.33 0 1 0 16 2.67zm0 24A10.65 10.65 0 0 1 10.56 25l-.38-.23-3.11.82.83-3.03-.25-.39A10.67 10.67 0 1 1 16 26.67z" />
      </svg>
    </a>
  );
}
