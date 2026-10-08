import { MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';

const AREAS = [
  { name: 'Maple Heights', x: 250, y: 140 },
  { name: 'Riverton', x: 585, y: 150 },
  { name: 'Cedar Grove', x: 190, y: 350 },
  { name: 'Fox Hollow', x: 455, y: 255 },
  { name: 'Birchwood', x: 620, y: 330 },
  { name: 'Old Mill District', x: 330, y: 485 },
];

const SHOP = { x: 400, y: 280 };

const STREET_XS = [70, 170, 275, 390, 505, 615, 715];
const STREET_YS = [80, 190, 300, 420];
const PARK_CELLS = new Set(['1-0', '4-1']);

const MAP_LABEL_STYLE = {
  fontFamily: "'Inter Tight', sans-serif",
  fontSize: 12.5,
  fontWeight: 600,
  letterSpacing: 1.2,
  paintOrder: 'stroke' as const,
  stroke: '#0D1F13',
  strokeWidth: 3.5,
  strokeLinejoin: 'round' as const,
};

export function ServiceArea() {
  return (
    <section id="service-area" className="bg-charcoal py-20 text-white sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="eyebrow">Service area</span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              If you can see us mowing, you're in luck.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              We cover six neighborhoods across the valley — all within a 15-minute mower ride of
              our shop. Fast arrival, no travel fees, ever.
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {AREAS.map((area) => (
                <li key={area.name} className="flex items-center gap-2.5 text-white/75">
                  <MapPin className="h-4 w-4 shrink-0 text-sunlight" />
                  {area.name}
                </li>
              ))}
            </ul>

            <p className="mt-8 flex items-center gap-2.5 rounded-2xl bg-white/[0.06] px-5 py-4 text-sm text-white/60">
              <Phone className="h-4 w-4 shrink-0 text-sunlight" />
              Just outside the map? Call (555) 014-2070 — we'll see what we can do.
            </p>
          </div>

          <Reveal delayMs={150}>
            <div className="relative overflow-hidden rounded-4xl shadow-lifted ring-1 ring-white/10">
              <svg
                viewBox="0 0 800 560"
                className="block h-auto w-full"
                role="img"
                aria-label="Map of the six neighborhoods we serve, all within our service radius around the shop"
              >
                <defs>
                  <radialGradient id="area-fill" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8FBF6A" stopOpacity="0.17" />
                    <stop offset="70%" stopColor="#8FBF6A" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#8FBF6A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
                    <stop offset="0%" stopColor="#0D1F13" stopOpacity="0" />
                    <stop offset="78%" stopColor="#0D1F13" stopOpacity="0" />
                    <stop offset="100%" stopColor="#0D1F13" stopOpacity="0.55" />
                  </radialGradient>
                </defs>

                <rect width="800" height="560" fill="#0D1F13" />

                {STREET_XS.slice(0, -1).map((x, i) =>
                  STREET_YS.slice(0, -1).map((y, j) => {
                    const isPark = PARK_CELLS.has(`${i}-${j}`);
                    return (
                      <rect
                        key={`${i}-${j}`}
                        x={x + 7}
                        y={y + 7}
                        width={STREET_XS[i + 1] - x - 14}
                        height={STREET_YS[j + 1] - y - 14}
                        rx="5"
                        fill={isPark ? '#2E5B33' : '#152B1B'}
                        fillOpacity={isPark ? 0.4 : 0.8}
                      />
                    );
                  })
                )}

                <circle cx={SHOP.x} cy={SHOP.y} r="232" fill="url(#area-fill)" />

                <path
                  d="M0 430 C 130 408, 240 452, 360 438 C 480 424, 560 402, 660 412 C 720 418, 760 408, 800 414"
                  fill="none"
                  stroke="#1C3A52"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
                <path
                  d="M0 430 C 130 408, 240 452, 360 438 C 480 424, 560 402, 660 412 C 720 418, 760 408, 800 414"
                  fill="none"
                  stroke="#29506F"
                  strokeWidth="17"
                  strokeLinecap="round"
                />
                <path
                  d="M0 430 C 130 408, 240 452, 360 438 C 480 424, 560 402, 660 412 C 720 418, 760 408, 800 414"
                  fill="none"
                  stroke="#3A6A92"
                  strokeWidth="5"
                  strokeOpacity="0.5"
                  strokeLinecap="round"
                />
                <text
                  x="150"
                  y="418"
                  fill="#9FC3E0"
                  fillOpacity="0.75"
                  fontSize="11"
                  fontStyle="italic"
                  fontFamily="'Inter', sans-serif"
                  letterSpacing="1.5"
                  transform="rotate(3 150 418)"
                >
                  Cedar River
                </text>

                {[
                  'M0 128 C 200 116, 420 150, 800 130',
                  'M386 0 C 400 190, 378 380, 396 560',
                  'M0 330 C 180 318, 420 322, 800 300',
                ].map((d) => (
                  <g key={d}>
                    <path d={d} fill="none" stroke="#08130B" strokeWidth="8" strokeLinecap="round" />
                    <path
                      d={d}
                      fill="none"
                      stroke="#E9E5D8"
                      strokeOpacity="0.38"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                <path
                  d="M615 80 C 600 250, 660 420, 640 560"
                  fill="none"
                  stroke="#E9E5D8"
                  strokeOpacity="0.16"
                  strokeWidth="2"
                />
                <path
                  d="M70 300 C 160 296, 250 308, 330 300"
                  fill="none"
                  stroke="#E9E5D8"
                  strokeOpacity="0.16"
                  strokeWidth="2"
                />

                <text
                  x="120"
                  y="112"
                  fill="#F3F1EA"
                  fillOpacity="0.45"
                  fontSize="10"
                  fontFamily="'Inter', sans-serif"
                  letterSpacing="2.5"
                >
                  RIDGE RD
                </text>
                <text
                  x="404"
                  y="70"
                  fill="#F3F1EA"
                  fillOpacity="0.45"
                  fontSize="10"
                  fontFamily="'Inter', sans-serif"
                  letterSpacing="2.5"
                  transform="rotate(88 404 70)"
                >
                  MILL AVE
                </text>

                <circle
                  cx={SHOP.x}
                  cy={SHOP.y}
                  r="232"
                  fill="none"
                  stroke="#A4D17C"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="7 6"
                />

                {AREAS.map((area) => (
                  <g key={area.name}>
                    <circle cx={area.x} cy={area.y} r="8.5" fill="#E8B44A" fillOpacity="0.16" />
                    <circle
                      cx={area.x}
                      cy={area.y}
                      r="4"
                      fill="#E8B44A"
                      stroke="#0D1F13"
                      strokeWidth="2"
                    />
                  </g>
                ))}

                <g>
                  <circle cx={SHOP.x} cy={SHOP.y} r="9" fill="#FFFFFF" fillOpacity="0.15">
                    <animate
                      attributeName="r"
                      values="9;20"
                      dur="2.4s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="fill-opacity"
                      values="0.3;0"
                      dur="2.4s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle
                    cx={SHOP.x}
                    cy={SHOP.y}
                    r="5"
                    fill="#FFFFFF"
                    stroke="#0D1F13"
                    strokeWidth="2"
                  />
                </g>

                <text
                  x={SHOP.x}
                  y={SHOP.y + 22}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11.5"
                  {...MAP_LABEL_STYLE}
                >
                  OUR SHOP
                </text>
                {AREAS.map((area) => (
                  <text
                    key={area.name}
                    x={area.x}
                    y={area.y + 20}
                    textAnchor="middle"
                    fill="#F3F1EA"
                    {...MAP_LABEL_STYLE}
                  >
                    {area.name.toUpperCase()}
                  </text>
                ))}

                <rect width="800" height="560" fill="url(#vignette)" />
              </svg>
            </div>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
