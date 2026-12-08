function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-bg-900"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 52% 40% at 78% 22%, rgba(15, 123, 108, 0.24), transparent 72%)',
          'radial-gradient(ellipse 45% 35% at 8% 4%, rgba(8, 44, 45, 0.88), transparent 70%)',
          'radial-gradient(ellipse 65% 42% at 50% 62%, rgba(8, 44, 45, 0.55), transparent 75%)',
          'radial-gradient(ellipse 55% 32% at 50% 100%, rgba(2, 19, 21, 0.85), transparent 75%)',
        ].join(', '),
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full text-accent"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 1120"
      >
        <path
          d="M-40 165C140 120 265 65 360 -10"
          opacity="0.14"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M1480 60C1285 170 1110 218 890 212"
          opacity="0.16"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M1480 285C1240 360 1015 385 760 368"
          opacity="0.11"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-40 610C195 562 415 572 620 632"
          opacity="0.09"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M1480 885C1290 950 1135 1020 980 1130"
          opacity="0.13"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  )
}

export default BackgroundDecor
