type IconeGitHubProps = {
  className?: string
}

function IconeGitHub({ className }: IconeGitHubProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <path
        clipRule="evenodd"
        d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.56 2.26 3.43 1.58.1-.73.39-1.23.7-1.52-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.43-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.13-1.44 3.07-1.14 3.07-1.14.62 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"
        fillRule="evenodd"
      />
    </svg>
  )
}

export default IconeGitHub
