import type { CSSProperties } from "react";

type BloomLook = { kind: string; n?: number; p: string; c: string; len?: number; w?: number; cr?: number };
const looks: Record<string, BloomLook> = {
  "🌼": { kind: "radial", n: 8, p: "#ffffff", c: "#ffc83d", len: 34, w: 11 },
  "🌻": { kind: "radial", n: 14, p: "#ffd23f", c: "#8a5a44", len: 36, w: 8, cr: 15 },
  "🌸": { kind: "round", n: 5, p: "#ffc2d6", c: "#f4799f" },
  "🌺": { kind: "round", n: 5, p: "#ffab9b", c: "#e8526a" },
  "🪷": { kind: "lotus", p: "#ffc9dc", c: "#ffd86b" },
  "🪻": { kind: "lavender", p: "#a58ce6", c: "#7fbf8e" },
  "🌹": { kind: "rose", p: "#ff6f8c", c: "#c93a5c" },
  "🌷": { kind: "tulip", p: "#ff7e9d", c: "#ffb3c6" },
};
const edge = "rgba(96,64,88,.28)";

export function Bloom({ icon, size = 72, x, y }: { icon: string; size?: number; x?: number; y?: number }) {
  const l = looks[icon] ?? looks["🌼"];
  let body;
  if (l.kind === "radial") {
    const n = l.n ?? 8;
    body = (
      <>
        {Array.from({ length: n }, (_, i) => (
          <ellipse key={i} cx="0" cy={-(l.len! / 2 + 6)} rx={l.w} ry={l.len! / 2} fill={l.p} stroke={edge} strokeWidth="1.5" transform={`rotate(${(i * 360) / n})`} />
        ))}
        <circle r={l.cr ?? 12} fill={l.c} stroke={edge} strokeWidth="1.5" />
        <circle r="3" cx="-3" cy="-3" fill="#fff" opacity=".5" />
      </>
    );
  } else if (l.kind === "round") {
    body = (
      <>
        {Array.from({ length: 5 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-22" rx="16" ry="21" fill={l.p} stroke={edge} strokeWidth="1.5" transform={`rotate(${i * 72})`} />
        ))}
        <circle r="8" fill={l.c} />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} r="1.8" cy="-12" fill="#fff" transform={`rotate(${i * 72 + 36})`} />
        ))}
      </>
    );
  } else if (l.kind === "lotus") {
    body = (
      <g transform="translate(0,22)">
        {[-62, -31, 31, 62, 0].map((a, i) => (
          <path key={a} d="M0 0 Q-17 -24 0 -52 Q17 -24 0 0Z" fill={i < 4 ? "#ffb0cb" : l.p} stroke={edge} strokeWidth="1.5" transform={`rotate(${a})`} />
        ))}
        <circle cy="-6" r="5" fill={l.c} />
      </g>
    );
  } else if (l.kind === "lavender") {
    body = (
      <>
        <path d="M0 40 L0 -34" stroke={l.c} strokeWidth="4" strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i}>
            <ellipse cx="-8" cy={-34 + i * 10} rx="5.5" ry="9" fill={l.p} stroke={edge} transform={`rotate(-28 -8 ${-34 + i * 10})`} />
            <ellipse cx="8" cy={-30 + i * 10} rx="5.5" ry="9" fill="#b7a2ee" stroke={edge} transform={`rotate(28 8 ${-30 + i * 10})`} />
          </g>
        ))}
        <ellipse cy="-42" rx="5.5" ry="9" fill={l.p} stroke={edge} />
      </>
    );
  } else if (l.kind === "rose") {
    body = (
      <>
        <circle r="30" fill={l.p} stroke={edge} strokeWidth="1.5" />
        <circle r="21" fill="#ff5878" />
        <circle r="12" fill="#ef4467" />
        <path d="M-12 2 Q0 -16 12 -2 Q5 13 -8 8" fill="none" stroke={l.c} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-24 -12 Q-10 -28 8 -26" fill="none" stroke="#ff9db1" strokeWidth="3" strokeLinecap="round" />
      </>
    );
  } else {
    body = (
      <g transform="translate(0,8)">
        <path d="M-27 -10 Q-30 -44 -15 -50 L0 -30 L15 -50 Q30 -44 27 -10 Q0 16 -27 -10Z" fill={l.p} stroke={edge} strokeWidth="1.5" />
        <path d="M-13 -8 Q-11 -40 0 -46 Q11 -40 13 -8 Q0 6 -13 -8Z" fill={l.c} />
      </g>
    );
  }
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} x={x} y={y} overflow="visible" aria-hidden="true">
      {body}
    </svg>
  );
}

export function Tree({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={`tree ${className}`} style={style} viewBox="0 0 220 340" aria-hidden="true">
      <path d="M96 340 Q104 230 100 170 L124 170 Q120 230 130 340Z" fill="#b99072" />
      <path d="M112 250 Q140 232 150 205" stroke="#b99072" strokeWidth="9" fill="none" strokeLinecap="round" />
      {[[110, 112, 92], [56, 172, 58], [166, 172, 60], [110, 52, 52]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="var(--leaf)" />
      ))}
      {[[84, 86, 46], [138, 140, 30], [46, 160, 26], [112, 38, 24]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="var(--leaf2)" opacity=".75" />
      ))}
    </svg>
  );
}

export function Mushroom({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M40 70 Q36 112 44 114 L76 114 Q84 112 80 70Z" fill="#fff1df" stroke="#d9b89a" strokeWidth="2" />
      <path d="M6 70 Q6 8 60 8 Q114 8 114 70 Q60 84 6 70Z" fill="#ff8fa6" stroke="#e46a86" strokeWidth="2" />
      {[[34, 36, 9], [70, 26, 11], [90, 52, 7], [52, 58, 6]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" opacity=".92" />
      ))}
    </svg>
  );
}

export function Crystal({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 150" aria-hidden="true">
      <polygon points="50,4 82,40 70,146 30,146 18,40" fill="#a9defa" stroke="#7bbbe0" strokeWidth="2" />
      <polygon points="50,4 18,40 50,60" fill="#d6f2ff" />
      <polygon points="50,4 82,40 50,60" fill="#bfe8fc" />
      <polygon points="50,60 70,146 30,146" fill="#8ccdf0" opacity=".6" />
    </svg>
  );
}

export function Rainbow({ className = "" }: { className?: string }) {
  const cols = ["#ff9aa8", "#ffc98a", "#fff09a", "#a9e5b8", "#a9d4ff", "#c9b4f2"];
  return (
    <svg className={className} viewBox="0 0 400 210" aria-hidden="true">
      {cols.map((c, i) => (
        <path key={c} d={`M${12 + i * 16} 205 A${188 - i * 16} ${188 - i * 16} 0 0 1 ${388 - i * 16} 205`} fill="none" stroke={c} strokeWidth="17" />
      ))}
    </svg>
  );
}

export function Basket({ size = 54 }: { size?: number }) {
  return (
    <svg viewBox="0 0 80 64" width={size} height={size * 0.8} aria-hidden="true">
      <path d="M14 30 Q14 2 40 2 Q66 2 66 30" fill="none" stroke="#c48a58" strokeWidth="5" strokeLinecap="round" />
      <path d="M6 28 H74 L66 60 Q40 66 14 60Z" fill="#e8b273" stroke="#c48a58" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 40 H68 M14 50 H66 M28 28 L26 62 M40 28 V64 M52 28 L54 62" stroke="#c48a58" strokeWidth="2" opacity=".7" />
      <rect x="4" y="24" width="72" height="8" rx="4" fill="#f2c88f" stroke="#c48a58" strokeWidth="2" />
    </svg>
  );
}

const ribbonColors: Record<string, string[]> = { "🎀": ["#ff6f9a", "#e24d7e"], "💛": ["#ffd24a", "#e9a92b"], "🩵": ["#7ec8f0", "#4fa5d6"] };

export function Bouquet({ flowers, wrap, ribbon, sticker, className = "" }: { flowers: string[]; wrap: "pink" | "hero"; ribbon: string; sticker: string; className?: string }) {
  const n = flowers.length;
  const cx = 170;
  const items = flowers.map((icon, i) => {
    const a = (n === 1 ? 0 : (i / (n - 1) - 0.5) * 100) * (Math.PI / 180);
    const r = i % 2 ? 150 : 108;
    return { icon, x: cx + Math.sin(a) * r, y: 285 - Math.cos(a) * r, r };
  });
  const [rc, rd] = ribbonColors[ribbon] ?? ribbonColors["🎀"];
  const p1 = wrap === "pink" ? "#f6b2c6" : "#e9504f";
  const p2 = wrap === "pink" ? "#ee93ae" : "#f4cd46";
  return (
    <svg className={className} viewBox="0 0 340 440" aria-label="ช่อดอกไม้">
      <ellipse cx="170" cy="428" rx="88" ry="9" fill="rgba(90,50,70,.14)" />
      {[...items].sort((a, b) => b.r - a.r).map((it, i) => (
        <path key={i} d={`M170 300 Q${(170 + it.x) / 2} ${(300 + it.y) / 2 + 20} ${it.x} ${it.y}`} stroke="#79b48a" strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
      {[...items].sort((a, b) => b.r - a.r).map((it, i) => (
        <Bloom key={i} icon={it.icon} size={84} x={it.x - 42} y={it.y - 42} />
      ))}
      <path d="M62 190 Q170 238 278 190 L220 420 Q170 432 120 420Z" fill={p1} stroke="rgba(90,50,70,.25)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M170 224 L278 190 L220 420 Q196 426 170 425Z" fill={p2} opacity=".75" />
      {wrap === "hero" && [[110, 290], [190, 340], [150, 380], [215, 280]].map(([x, y], i) => (
        <polygon key={i} points="0,-9 3,-3 9,-3 4,1 6,8 0,4 -6,8 -4,1 -9,-3 -3,-3" transform={`translate(${x},${y})`} fill="#ffe36b" />
      ))}
      <path d="M62 190 Q170 238 278 190" fill="none" stroke="#fff" strokeWidth="3" opacity=".6" />
      <g transform="translate(170,284)">
        <path d="M0 0 C-50 -36 -64 12 -8 8Z" fill={rc} stroke={rd} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 0 C50 -36 64 12 8 8Z" fill={rc} stroke={rd} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-4 8 L-30 46 L-12 40 L-4 54Z M4 8 L30 46 L12 40 L4 54Z" fill={rd} />
        <circle r="11" cy="3" fill={rc} stroke={rd} strokeWidth="2.5" />
      </g>
      <g transform="translate(222,362)">
        <circle r="26" fill="#fff8cf" stroke="#f1d36a" strokeWidth="3" />
        {sticker === "⭐" && <polygon points="0,-15 4.5,-5 15,-4.5 7,3 9.5,14 0,8.5 -9.5,14 -7,3 -15,-4.5 -4.5,-5" fill="#ffc83d" stroke="#e9a92b" strokeWidth="1.5" strokeLinejoin="round" />}
        {sticker === "♥" && <path d="M0 13 C-22 -2 -12 -17 0 -7 C12 -17 22 -2 0 13Z" fill="#ff6f9a" />}
        {sticker === "⚡" && <path d="M4 -16 L-9 3 H-1 L-4 16 L9 -4 H1Z" fill="#ef5750" stroke="#c63c3c" strokeWidth="1.5" strokeLinejoin="round" />}
      </g>
    </svg>
  );
}

export function Character({
  kind,
  label,
  mood = "",
  showLabel = false,
}: {
  kind: "morgan" | "paint" | "demon";
  label: string;
  mood?: string;
  showLabel?: boolean;
}) {
  const stroke = "#6b5060";
  const demon = kind === "demon";
  const skin = demon ? "#cdb3f0" : "#ffe2c6";
  const eyeY = 66;
  const mouth = demon
    ? mood === "defeated" ? <path d="M64 92 Q80 82 96 92" stroke={stroke} strokeWidth="3" fill="#8d5470" strokeLinecap="round" />
      : mood === "panic" ? <ellipse cx="80" cy="92" rx="9" ry="11" fill="#8d4a6b" stroke={stroke} strokeWidth="2.5" />
      : <><path d="M62 88 Q80 106 98 88Z" fill="#8d4a6b" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" /><path d="M68 89 L72 97 L76 90Z M92 89 L88 97 L84 90Z" fill="#fff" /></>
    : mood === "happy" ? <path d="M64 84 Q80 106 96 84Z" fill="#c4546d" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      : <path d="M68 88 Q80 98 92 88" stroke={stroke} strokeWidth="3" fill="none" strokeLinecap="round" />;
  const eye = (x: number) =>
    mood === "defeated" ? (
      <path d={`M${x - 6} ${eyeY - 6} L${x + 6} ${eyeY + 6} M${x + 6} ${eyeY - 6} L${x - 6} ${eyeY + 6}`} stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
    ) : demon ? (
      <g className="g-eye">
        <ellipse cx={x} cy={eyeY} rx={mood === "panic" ? 11 : 9} ry={mood === "panic" ? 13 : 11} fill="#fff" stroke={stroke} strokeWidth="2.5" />
        <circle cx={x} cy={eyeY + 1} r={mood === "panic" ? 3 : 5} fill="#4a3446" />
      </g>
    ) : (
      <g className="g-eye">
        <ellipse cx={x} cy={eyeY} rx="5.5" ry="7.5" fill="#4a3844" />
        <circle cx={x + 1.8} cy={eyeY - 2.5} r="2" fill="#fff" />
      </g>
    );
  return (
    <div className={`character ${kind} ${mood}`}>
      <svg viewBox="0 0 160 196" className="char-svg" aria-label={label}>
        <ellipse cx="80" cy="190" rx="44" ry="6" fill="rgba(80,50,70,.15)" />
        {/* legs */}
        <g className="legs">
          <rect className="leg-l" x="52" y="150" width="20" height="34" rx="9" fill={demon ? "#9b7bd0" : skin} stroke={stroke} strokeWidth="3" />
          <rect className="leg-r" x="88" y="150" width="20" height="34" rx="9" fill={demon ? "#9b7bd0" : skin} stroke={stroke} strokeWidth="3" />
          <ellipse cx="62" cy="184" rx="15" ry="7" fill={demon ? "#ffd45e" : "#fff"} stroke={stroke} strokeWidth="3" />
          <ellipse cx="98" cy="184" rx="15" ry="7" fill={demon ? "#ffd45e" : "#fff"} stroke={stroke} strokeWidth="3" />
        </g>
        {demon && (
          <>
            <path className="tail" d="M112 140 Q150 140 146 110 Q144 100 136 106" stroke="#8c6cc4" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M130 100 L146 94 L142 112Z" fill="#ffd45e" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <path className="wing" d="M44 118 Q8 96 14 70 Q36 74 48 100Z" fill="#8c6cc4" stroke={stroke} strokeWidth="3" />
            <path className="wing r" d="M116 118 Q152 96 146 70 Q124 74 112 100Z" fill="#8c6cc4" stroke={stroke} strokeWidth="3" />
          </>
        )}
        {/* back hair for Paint */}
        {kind === "paint" && <path d="M28 70 Q22 18 80 16 Q138 18 132 70 Q136 112 122 120 L38 120 Q24 112 28 70Z" fill="#5c4658" stroke={stroke} strokeWidth="3" />}
        {/* body */}
        <rect x="42" y="104" width="76" height="56" rx="26" fill={demon ? "#9b7bd0" : kind === "morgan" ? "#ef5750" : "#ffd45e"} stroke={stroke} strokeWidth="3" />
        {demon ? (
          <ellipse cx="80" cy="134" rx="22" ry="18" fill="#c9b2ec" />
        ) : null}
        <polygon points="80,116 85,128 98,129 88,137 91,150 80,143 69,150 72,137 62,129 75,128" fill={kind === "morgan" ? "#ffd84f" : "#ff8fb0"} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        <g className="arm-l"><ellipse cx="38" cy="126" rx="10" ry="18" fill={demon ? "#9b7bd0" : kind === "morgan" ? "#ef5750" : "#ffd45e"} stroke={stroke} strokeWidth="3" transform="rotate(14 38 126)" /><circle cx="33" cy="142" r="8" fill={skin} stroke={stroke} strokeWidth="3" /></g>
        <g className="arm-r"><ellipse cx="122" cy="126" rx="10" ry="18" fill={demon ? "#9b7bd0" : kind === "morgan" ? "#ef5750" : "#ffd45e"} stroke={stroke} strokeWidth="3" transform="rotate(-14 122 126)" /><circle cx="127" cy="142" r="8" fill={skin} stroke={stroke} strokeWidth="3" /></g>
        {/* horns / ears */}
        {demon ? (
          <>
            <path d="M38 38 L28 4 L58 26Z" fill="#ffd45e" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <path d="M122 38 L132 4 L102 26Z" fill="#ffd45e" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <ellipse cx="33" cy="70" rx="7" ry="10" fill={skin} stroke={stroke} strokeWidth="3" />
            <ellipse cx="127" cy="70" rx="7" ry="10" fill={skin} stroke={stroke} strokeWidth="3" />
          </>
        )}
        {/* head */}
        <ellipse cx="80" cy="64" rx="48" ry="44" fill={skin} stroke={stroke} strokeWidth="3" />
        {kind === "morgan" && (
          <>
            <path d="M33 58 Q34 16 80 15 Q126 16 127 58 Q112 38 80 40 Q48 38 33 58Z" fill="#5c4658" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <path d="M74 16 Q70 2 86 6" stroke="#5c4658" strokeWidth="5" fill="none" strokeLinecap="round" />
          </>
        )}
        {kind === "paint" && (
          <>
            <path d="M34 62 Q36 18 80 17 Q124 18 126 62 Q108 30 80 38 Q56 30 34 62Z" fill="#5c4658" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <g transform="translate(116,26)"><path d="M0 0 C-14 -14 -18 6 -2 4Z M0 0 C14 -14 18 6 2 4Z" fill="#ff8fb0" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" /><circle r="4" fill="#ffd84f" stroke={stroke} strokeWidth="2" /></g>
          </>
        )}
        {kind !== "demon" && <><path d="M48 50 Q58 45 70 50" stroke="#4a3844" strokeWidth="4.5" fill="none" strokeLinecap="round" /><path d="M90 50 Q102 45 112 50" stroke="#4a3844" strokeWidth="4.5" fill="none" strokeLinecap="round" /></>}
        {eye(60)}
        {eye(100)}
        <ellipse cx="46" cy="82" rx="9" ry="5.5" fill="#ff9db1" opacity=".6" />
        <ellipse cx="114" cy="82" rx="9" ry="5.5" fill="#ff9db1" opacity=".6" />
        {mouth}
      </svg>
      {showLabel && <div className="name-tag">{label}</div>}
    </div>
  );
}
