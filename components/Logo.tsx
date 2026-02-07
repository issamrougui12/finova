export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 418.05 480.32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="logo-gradient-1"
          x1="226.24"
          y1="-9.84"
          x2="233.53"
          y2="464.41"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#25af82" />
          <stop offset="1" stopColor="#32e384" />
        </linearGradient>
        <linearGradient
          id="logo-gradient-2"
          x1="249.06"
          y1="-10.19"
          x2="256.34"
          y2="464.06"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#25af82" />
          <stop offset="1" stopColor="#32e384" />
        </linearGradient>
        <linearGradient
          id="logo-gradient-3"
          x1="46.52"
          y1="-7.08"
          x2="53.8"
          y2="467.17"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(12.15 -9.61) rotate(13.28)"
        >
          <stop offset="0" stopColor="#25af82" />
          <stop offset="1" stopColor="#32e384" />
        </linearGradient>
      </defs>
      <g>
        <path
          fill="url(#logo-gradient-1)"
          d="m204.57,94.91C23.82,93.94-2.92,345.96,101.62,454.59c15.87,18.79,52.64,45.64,19.14,2.75-46.95-71.43-46.57-178.67-7.77-253.83,58.3-122.58,247.3-.07,305.06-114.86-61.46,44.37-141.62,9.21-213.48,6.25Z"
        />
        <path
          fill="url(#logo-gradient-2)"
          d="m116.28,287.8c62.31-93.07,230.91,13.54,273.15-100.61-80.43,39.28-266.24-38.19-273.15,100.61Z"
        />
        <circle
          fill="url(#logo-gradient-3)"
          cx="47.36"
          cy="47.36"
          r="47.36"
          transform="translate(-9.61 12.15) rotate(-13.28)"
        />
      </g>
    </svg>
  )
}
