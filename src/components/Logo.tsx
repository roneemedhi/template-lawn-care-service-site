type LogoProps = {
  className?: string;
  dark?: boolean;
};

export function Logo({ className = '', dark = false }: LogoProps) {
  return (
    <span
      className={`font-display font-extrabold uppercase leading-none tracking-[0.08em] ${
        dark ? 'text-white' : 'text-pine'
      } ${className}`}
    >
      Mow<span className={dark ? 'text-moss-light' : 'text-moss'}> Problems</span>
    </span>
  );
}
