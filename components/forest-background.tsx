export function ForestBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5">
      {/* Animated floating leaves */}
      <div
        className="absolute top-10 left-10 w-2 h-2 bg-accent rounded-full animate-bounce"
        style={{ animationDelay: "0s", animationDuration: "3s" }}
      />
      <div
        className="absolute top-20 right-20 w-1 h-1 bg-accent/70 rounded-full animate-bounce"
        style={{ animationDelay: "1s", animationDuration: "4s" }}
      />
      <div
        className="absolute top-40 left-1/4 w-1.5 h-1.5 bg-accent/50 rounded-full animate-bounce"
        style={{ animationDelay: "2s", animationDuration: "5s" }}
      />
      <div
        className="absolute top-60 right-1/3 w-2 h-2 bg-accent/60 rounded-full animate-bounce"
        style={{ animationDelay: "3s", animationDuration: "3.5s" }}
      />
      <div
        className="absolute top-80 left-2/3 w-1 h-1 bg-accent/40 rounded-full animate-bounce"
        style={{ animationDelay: "4s", animationDuration: "4.5s" }}
      />

      {/* Tree silhouettes in corners */}
      <div className="absolute bottom-0 left-0 w-32 h-48 opacity-30">
        <svg viewBox="0 0 128 192" fill="currentColor" className="text-primary w-full h-full">
          <path d="M64,192 L64,144 L48,128 L32,112 L16,96 L0,80 L16,80 L32,64 L48,48 L64,32 L80,48 L96,64 L112,80 L128,80 L112,96 L96,112 L80,128 L64,144 Z" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-24 h-36 opacity-30">
        <svg viewBox="0 0 96 144" fill="currentColor" className="text-primary w-full h-full">
          <path d="M48,144 L48,108 L36,96 L24,84 L12,72 L0,60 L12,60 L24,48 L36,36 L48,24 L60,36 L72,48 L84,60 L96,60 L84,72 L72,84 L60,96 L48,108 Z" />
        </svg>
      </div>
    </div>
  )
}
