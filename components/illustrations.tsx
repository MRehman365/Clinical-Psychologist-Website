/** Original SVG artwork for the benefit and service cards. */

const SKIN = ["#f3cdb4", "#a8694a", "#e2a886"];

function Chair({ color }: { color: string }) {
  return (
    <g>
      <path
        d="M10 136v34M66 136v34"
        stroke="#8a5a3c"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="0" y="54" width="20" height="84" rx="10" fill={color} />
      <rect x="2" y="114" width="74" height="26" rx="11" fill={color} />
      <rect x="2" y="128" width="74" height="12" rx="6" fill="#000" opacity=".07" />
    </g>
  );
}

function Sitter({
  shirt,
  pants,
  hair,
  skin,
  bun = false,
}: {
  shirt: string;
  pants: string;
  hair: string;
  skin: string;
  bun?: boolean;
}) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M84 116 88 160" stroke={pants} strokeWidth="13" />
      <path d="M44 112 84 114" stroke={pants} strokeWidth="19" />
      <path d="M86 167h14" stroke="#33303d" strokeWidth="9" />
      <rect x="42" y="46" width="11" height="18" rx="5" fill={skin} />
      <path
        d="M34 118 32 76q0-18 15-18t16 18l-1 42Z"
        fill={shirt}
      />
      <circle cx="49" cy="38" r="14" fill={skin} />
      <path
        d="M60 28C55 18 34 18 33 36c0 8 3 13 6 15 0-9 4-15 9-17 5 0 10-2 12-6Z"
        fill={hair}
      />
      {bun && <circle cx="34" cy="27" r="7" fill={hair} />}
      <path d="M48 74 58 96 80 96" stroke={shirt} strokeWidth="11" />
      <path d="M48 74 58 96 80 96" stroke="#000" strokeWidth="11" opacity=".06" />
      <circle cx="84" cy="96" r="5.500" fill={skin} />
    </g>
  );
}

function Plant() {
  return (
    <g>
      <g fill="#5fa777">
        {[-58, -32, -8, 18, 44, 66].map((angle, i) => (
          <path
            key={angle}
            d="M0 0C-11-16-9-38 0-52 9-38 11-16 0 0Z"
            transform={`rotate(${angle})`}
            opacity={i % 2 ? 1 : 0.78}
          />
        ))}
      </g>
      <path d="M-13-2h26l-4 24H-9Z" fill="#f2c230" />
      <rect x="-15" y="-5" width="30" height="7" rx="3" fill="#dca91b" />
    </g>
  );
}

function Shadow() {
  return <ellipse cx="160" cy="176" rx="142" ry="7" fill="#352a44" opacity=".06" />;
}

function Individual() {
  return (
    <>
      <Shadow />
      <g transform="translate(24 0)">
        <Chair color="#f2a5b0" />
        <Sitter shirt="#4f8fd0" pants="#85858f" hair="#7a4a30" skin={SKIN[0]} />
      </g>
      <path d="M160 124v44M148 170h24" stroke="#8a5a3c" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="160" cy="122" rx="25" ry="5" fill="#a06a47" />
      <g transform="translate(160 97)">
        <Plant />
      </g>
      <g transform="translate(296 0) scale(-1 1)">
        <Chair color="#f2a5b0" />
        <Sitter shirt="#f4cf3a" pants="#2d62ad" hair="#25304f" skin={SKIN[2]} bun />
      </g>
    </>
  );
}

function Career() {
  return (
    <>
      <Shadow />
      <rect x="112" y="14" width="96" height="70" rx="8" fill="#e9fff4" stroke="#352a44" strokeWidth="2.5" />
      <path d="M126 72V60h16V48h16V36h16V24" stroke="#5fa777" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M174 24h18l-5 6 5 6h-18" fill="#f2c230" />
      <path d="M160 84v84M144 170h32" stroke="#8a5a3c" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(24 0)">
        <Chair color="#6fc08b" />
        <Sitter shirt="#f3a3b4" pants="#2c5b4a" hair="#8a4526" skin={SKIN[1]} />
      </g>
      <g transform="translate(296 0) scale(-1 1)">
        <Chair color="#6fc08b" />
        <Sitter shirt="#8fc0ee" pants="#3d64a0" hair="#25304f" skin={SKIN[2]} bun />
      </g>
    </>
  );
}

function Research() {
  return (
    <>
      <Shadow />
      <rect x="150" y="14" width="124" height="70" rx="8" fill="#e9fff4" stroke="#352a44" strokeWidth="2.5" />
      <path d="M166 72V54M184 72V44M202 72V58" stroke="#8fc0ee" strokeWidth="9" strokeLinecap="round" />
      <path d="M220 66 232 48l12 8 16-26" stroke="#e8694a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(54 0)">
        <Chair color="#ecc978" />
        <Sitter shirt="#f4cf3a" pants="#2d62ad" hair="#25304f" skin={SKIN[2]} bun />
      </g>
      <path d="M140 112v58M272 112v58" stroke="#8a5a3c" strokeWidth="6" strokeLinecap="round" />
      <rect x="126" y="104" width="160" height="10" rx="5" fill="#a06a47" />
      <path d="M152 102h40l10-28" stroke="#4a4358" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="222" y="95" width="46" height="9" rx="2" fill="#6fc08b" />
      <rect x="227" y="86" width="38" height="9" rx="2" fill="#f2a5b0" />
      <rect x="224" y="77" width="42" height="9" rx="2" fill="#4f8fd0" />
    </>
  );
}

const serviceArt = { therapy: Individual, career: Career, research: Research };

export function ServiceArt({ name }: { name: keyof typeof serviceArt }) {
  const Art = serviceArt[name];
  return (
    <svg viewBox="0 0 320 190" className="h-auto w-full" fill="none" aria-hidden="true">
      <Art />
    </svg>
  );
}

const DARK = "#2b2a2e";
const MID = "#b9b4b0";
const PALE = "#ddd7d1";

function Unstuck() {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M8 112C40 120 60 92 40 74S4 70 18 46s52-22 50 10-44 40-34 60 46 6 52-22S62 40 84 24s40 14 24 36-46 26-34 48 38 8 46-8"
        stroke={PALE}
        strokeWidth="6"
      />
      <path d="M120 100c10-18 24-22 40-22" stroke={MID} strokeWidth="6" />
      <g stroke={DARK} strokeWidth="9">
        <path d="M150 58 146 88" strokeWidth="15" />
        <path d="M146 90 160 108 158 130M145 90 134 110 122 124" />
        <path d="M150 60 164 76 174 70M148 60 134 74" strokeWidth="6" />
      </g>
      <circle cx="154" cy="36" r="10" fill={DARK} />
    </g>
  );
}

function Connect() {
  return (
    <g>
      <path d="M44 132c0-34 8-54 30-54s34 18 36 54Z" fill={PALE} />
      <path d="M90 132c0-36 10-58 34-58s34 22 34 58Z" fill={MID} />
      <path d="M66 28c-20 2-24 24-20 52 8 6 18 4 22-2Z" fill={MID} />
      <circle cx="80" cy="50" r="18" fill="#eee9e4" />
      <path d="M62 52c-4-28 28-34 36-14-12-2-22 2-26 16Z" fill={MID} />
      <circle cx="116" cy="44" r="18" fill="#e4ded8" />
      <path d="M100 36c4-22 38-20 36 6-1 8-3 12-6 14 0-12-10-20-30-20Z" fill={DARK} />
      <path
        d="M140 92c-8 18-32 24-58 20M56 98c12 16 34 20 52 12"
        fill="none"
        stroke={DARK}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}

function Confidence() {
  return (
    <g>
      <path d="M64 132V114h36V98h36v34Z" fill={PALE} />
      <path d="M100 98h36v8h-36ZM64 114h36v6H64Z" fill={MID} />
      <path d="M62 132 18 140h46Z" fill={DARK} opacity=".18" />
      <g fill="none" stroke={DARK} strokeLinecap="round" strokeLinejoin="round">
        <path d="M118 42v26" strokeWidth="19" />
        <path d="M113 70 110 94M123 70l4 24" strokeWidth="10" />
        <path d="M108 38 94 54l12 10M128 38l14 16-12 10" strokeWidth="6" />
      </g>
      <circle cx="118" cy="17" r="11" fill={DARK} />
    </g>
  );
}

function Peace() {
  const leaves = [-150, -128, -106, -84, -62, -40, 40, 62, 84, 106, 128, 150];
  return (
    <g>
      {leaves.map((angle, i) => (
        <path
          key={angle}
          d="M100 8c8 8 8 20 0 28-8-8-8-20 0-28Z"
          fill={i % 3 ? PALE : MID}
          transform={`rotate(${180 - angle} 100 74) rotate(${angle > 0 ? 34 : -34} 100 22)`}
        />
      ))}
      <ellipse cx="100" cy="128" rx="46" ry="6" fill={DARK} opacity=".12" />
      <circle cx="100" cy="54" r="10" fill={MID} />
      <circle cx="100" cy="42" r="5" fill={DARK} />
      <path d="M90 104V80q0-12 10-12t10 12v24Z" fill={MID} />
      <path
        d="M91 78 76 104M109 78l15 26"
        stroke={MID}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M62 118c8-16 28-16 38-10 10-6 30-6 38 10-12 8-64 8-76 0Z" fill={DARK} />
    </g>
  );
}

const benefitArt = {
  unstuck: Unstuck,
  connect: Connect,
  confidence: Confidence,
  peace: Peace,
};

export function BenefitArt({ name }: { name: keyof typeof benefitArt }) {
  const Art = benefitArt[name];
  return (
    <svg viewBox="0 0 200 144" className="mx-auto h-[130px] w-auto" aria-hidden="true">
      <Art />
    </svg>
  );
}
