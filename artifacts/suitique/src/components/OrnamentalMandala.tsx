type OrnamentalMandalaProps = {
  size?: number;
  className?: string;
  variant?: "mandala" | "lotus" | "sparkle" | "diamond" | "paisley";
  strokeColor?: string;
};

export function OrnamentalMandala({
  size = 32,
  className = "",
  variant = "mandala",
  strokeColor = "currentColor",
}: OrnamentalMandalaProps) {
  if (variant === "sparkle") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        style={{ color: strokeColor }}
      >
        <g
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M32 6 L32 22" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite]" />
          <path d="M32 42 L32 58" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_0.3s]" />
          <path d="M6 32 L22 32" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_0.6s]" />
          <path d="M42 32 L58 32" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_0.9s]" />
          <path d="M14 14 L24 24" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_0.15s]" />
          <path d="M40 40 L50 50" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_0.45s]" />
          <path d="M50 14 L40 24" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_0.75s]" />
          <path d="M24 40 L14 50" className="origin-center [animation:sd-twinkle_2.4s_ease-in-out_infinite_1.05s]" />
          <circle cx="32" cy="32" r="3" fill="currentColor" className="[animation:sd-pulse_2.4s_ease-in-out_infinite]" />
        </g>
        <style>{`
          @keyframes sd-twinkle {
            0%, 100% { opacity: 0.25; transform: scale(0.85); }
            50% { opacity: 1; transform: scale(1.1); }
          }
          @keyframes sd-pulse {
            0%, 100% { opacity: 0.7; transform: scale(0.9); transform-origin: 32px 32px; }
            50% { opacity: 1; transform: scale(1.15); transform-origin: 32px 32px; }
          }
        `}</style>
      </svg>
    );
  }

  if (variant === "lotus") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        className={className}
        style={{ color: strokeColor }}
      >
        <g
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path
            d="M60 95 C 35 90, 22 70, 28 50 C 38 60, 50 65, 60 95"
            className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_2.6s_ease-out_forwards_infinite]"
          />
          <path
            d="M60 95 C 85 90, 98 70, 92 50 C 82 60, 70 65, 60 95"
            className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_2.6s_ease-out_forwards_infinite_0.2s]"
          />
          <path
            d="M60 95 C 50 80, 45 60, 50 38 C 55 50, 60 60, 60 95"
            className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_2.6s_ease-out_forwards_infinite_0.4s]"
          />
          <path
            d="M60 95 C 70 80, 75 60, 70 38 C 65 50, 60 60, 60 95"
            className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_2.6s_ease-out_forwards_infinite_0.6s]"
          />
          <path
            d="M60 95 C 60 75, 60 50, 60 28"
            className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_2.6s_ease-out_forwards_infinite_0.8s]"
          />
          <path d="M40 95 H 80" />
        </g>
        <style>{`
          @keyframes sd-draw {
            0% { stroke-dashoffset: 200; opacity: 0; }
            30%, 80% { opacity: 1; }
            60% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 0; opacity: 0.6; }
          }
        `}</style>
      </svg>
    );
  }

  if (variant === "diamond") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        style={{ color: strokeColor }}
      >
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M32 10 L54 32 L32 54 L10 32 Z" className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_3s_ease-out_forwards_infinite]" />
          <path d="M32 20 L44 32 L32 44 L20 32 Z" className="[stroke-dasharray:150] [stroke-dashoffset:150] [animation:sd-draw_3s_ease-out_forwards_infinite_0.3s]" />
          <circle cx="32" cy="32" r="3" fill="currentColor" className="[animation:sd-pulse_3s_ease-in-out_infinite]" />
        </g>
        <style>{`
          @keyframes sd-draw {
            0% { stroke-dashoffset: 200; opacity: 0; }
            30%, 80% { opacity: 1; }
            60% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 0; opacity: 0.6; }
          }
          @keyframes sd-pulse {
            0%, 100% { opacity: 0.7; transform: scale(0.9); transform-origin: 32px 32px; }
            50% { opacity: 1; transform: scale(1.2); transform-origin: 32px 32px; }
          }
        `}</style>
      </svg>
    );
  }

  if (variant === "paisley") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        style={{ color: strokeColor }}
      >
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" className="[transform-origin:32px_32px] [animation:sd-float_4s_ease-in-out_infinite_alternate]">
          <path d="M32 10 C45 10 50 25 50 35 C50 48 40 54 32 54 C20 54 14 42 14 32 C14 20 22 15 32 10 Z" className="[stroke-dasharray:200] [stroke-dashoffset:200] [animation:sd-draw_3s_ease-out_forwards_infinite]" />
          <path d="M32 20 C38 20 40 28 40 35 C40 42 35 46 32 46 C25 46 22 38 22 32 C22 25 28 20 32 20 Z" className="[stroke-dasharray:150] [stroke-dashoffset:150] [animation:sd-draw_3s_ease-out_forwards_infinite_0.3s]" />
          <circle cx="32" cy="35" r="3" fill="currentColor" />
        </g>
        <style>{`
          @keyframes sd-float {
            from { transform: translateY(-3px) rotate(-2deg); }
            to { transform: translateY(3px) rotate(2deg); }
          }
          @keyframes sd-draw {
            0% { stroke-dashoffset: 200; opacity: 0; }
            30%, 80% { opacity: 1; }
            60% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 0; opacity: 0.6; }
          }
        `}</style>
      </svg>
    );
  }

  // default: mandala
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={{ color: strokeColor }}
    >
      <g
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        className="[transform-origin:32px_32px] [animation:sd-rotate_30s_linear_infinite]"
      >
        <circle cx="32" cy="32" r="6" />
        <circle cx="32" cy="32" r="14" strokeDasharray="2 3" />
        <circle cx="32" cy="32" r="22" strokeDasharray="1 4" />
        <circle cx="32" cy="32" r="29" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          return (
            <g key={i} transform={`rotate(${angle} 32 32)`}>
              <path d="M32 10 L29 16 L32 22 L35 16 Z" />
              <circle cx="32" cy="6" r="1.2" fill="currentColor" />
            </g>
          );
        })}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16 + 11.25;
          return (
            <g key={`p-${i}`} transform={`rotate(${angle} 32 32)`}>
              <circle cx="32" cy="14" r="0.9" fill="currentColor" />
            </g>
          );
        })}
      </g>
      <style>{`
        @keyframes sd-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </svg>
  );
}
