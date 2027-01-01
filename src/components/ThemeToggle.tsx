export function ThemeToggle() {
  return (
    <button
      type="button"
      id="themeToggle"
      data-theme-toggle
      aria-pressed="false"
      aria-label="Switch to dark theme"
      className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-black/25 bg-white px-3 text-sm font-semibold text-black shadow-sm"
    >
      <span data-theme-label>Dark</span>
    </button>
  );
}
