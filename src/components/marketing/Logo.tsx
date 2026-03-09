export function Logo({ className = "", size = "default" }: { className?: string; size?: "default" | "small" }) {
  const h = size === "small" ? "h-8" : "h-10"
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {/* Water drop with brain */}
      <svg
        viewBox="0 0 60 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${h} w-auto`}
      >
        {/* Drop shape */}
        <path
          d="M30 4C30 4 4 32 4 46C4 60.36 15.64 68 30 68C44.36 68 56 60.36 56 46C56 32 30 4 30 4Z"
          fill="#0D9488"
        />
        {/* Brain highlight lines */}
        <path
          d="M20 40C20 40 24 36 30 36C36 36 38 40 38 40"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M18 46C18 46 22 42 30 42C38 42 42 46 42 46"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M22 52C22 52 25 49 30 49C35 49 38 52 38 52"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
        {/* Central brain line */}
        <line x1="30" y1="32" x2="30" y2="56" stroke="white" strokeWidth="1.5" opacity="0.3" />
      </svg>
      {/* Text */}
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-gray-900" style={{ lineHeight: "1.1" }}>
          SANE
        </span>
        <span className="text-lg font-extrabold tracking-tight text-teal-600" style={{ lineHeight: "1.1" }}>
          DROP
        </span>
      </div>
    </div>
  )
}

export function LogoWhite({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <svg
        viewBox="0 0 60 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
      >
        <path
          d="M30 4C30 4 4 32 4 46C4 60.36 15.64 68 30 68C44.36 68 56 60.36 56 46C56 32 30 4 30 4Z"
          fill="#14B8A6"
        />
        <path
          d="M20 40C20 40 24 36 30 36C36 36 38 40 38 40"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M18 46C18 46 22 42 30 42C38 42 42 46 42 46"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M22 52C22 52 25 49 30 49C35 49 38 52 38 52"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
        <line x1="30" y1="32" x2="30" y2="56" stroke="white" strokeWidth="1.5" opacity="0.3" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-white" style={{ lineHeight: "1.1" }}>
          SANE
        </span>
        <span className="text-lg font-extrabold tracking-tight text-white" style={{ lineHeight: "1.1" }}>
          DROP
        </span>
      </div>
    </div>
  )
}
