import { useEffect, useRef, useState } from "react";
import { Basket, Bloom, Bouquet, Character, Crystal, Mushroom, Rainbow, Tree } from "./Art";

type Scene = "intro" | "forest" | "boss" | "bouquet" | "finale";
type Flower = { id: string; icon: string; name: string };

const forests = [
  {
    name: "ป่าเห็ดจิ๋ว",
    subtitle: "แตะเกบดอกไม้เรวไออ้วน",
    className: "mushroom",
    flowers: [
      { id: "m1", icon: "🌼", name: "เดซี่น้ำผึ้ง" },
      { id: "m2", icon: "🌷", name: "ทิวลิปแก้มแดง" },
      { id: "m3", icon: "🌻", name: "ทานตะวันจิ๋ว" },
    ],
  },
  {
    name: "ป่าซากุระฟูฟ่องง",
    subtitle: "แตะเกบดอกไม้เรวไออ้วน",
    className: "sakura",
    flowers: [
      { id: "s1", icon: "🌸", name: "ซากุระดาว" },
      { id: "s2", icon: "🌺", name: "ชบาสีลูกพีช" },
      { id: "s3", icon: "🪷", name: "บัวเมฆ" },
    ],
  },
  {
    name: "ป่าคริสตัลวิบวึบบ",
    subtitle: "แตะเกบดอกไม้เรวไออ้วน",
    className: "crystal",
    flowers: [
      { id: "c1", icon: "🪻", name: "ลาเวนเดอร์จันทรา" },
      { id: "c2", icon: "🌹", name: "กุหลาบแก้ว" },
      { id: "c3", icon: "🌼", name: "เดซี่เกล็ดดาว" },
    ],
  },
  {
    name: "ทุ่งหญ้ารุ้งง",
    subtitle: "แตะเกบดอกไม้เรวไออ้วน",
    className: "meadow",
    flowers: [
      { id: "g1", icon: "🌻", name: "ทานตะวันยิ้ม" },
      { id: "g2", icon: "🌷", name: "ทิวลิปสายรุ้ง" },
      { id: "g3", icon: "🌸", name: "ดอกหัวใจ" },
    ],
  },
];

const solution = [
  5, 3, 4, 6, 7, 8, 9, 1, 2, 6, 7, 2, 1, 9, 5, 3, 4, 8, 1, 9, 8, 3, 4, 2,
  5, 6, 7, 8, 5, 9, 7, 6, 1, 4, 2, 3, 4, 2, 6, 8, 5, 3, 7, 9, 1, 7, 1, 3,
  9, 2, 4, 8, 5, 6, 9, 6, 1, 5, 3, 7, 2, 8, 4, 2, 8, 7, 4, 1, 9, 6, 3, 5,
  3, 4, 5, 2, 8, 6, 1, 7, 9,
];

// 48 clues, kept generous for a friendly storybook challenge.
const puzzle = [
  5, 3, 0, 6, 7, 0, 0, 1, 0, 6, 0, 2, 1, 9, 5, 0, 0, 0, 0, 9, 8, 3, 0, 0,
  5, 6, 0, 8, 5, 0, 7, 6, 0, 0, 2, 0, 4, 0, 6, 0, 5, 0, 7, 0, 1, 7, 1, 0,
  9, 0, 0, 8, 5, 0, 9, 6, 1, 0, 3, 7, 0, 8, 0, 2, 8, 0, 4, 1, 9, 0, 3, 0,
  3, 4, 5, 0, 8, 6, 0, 0, 9,
];

function FloatingBits({ hearts = false }: { hearts?: boolean }) {
  return (
    <div className="floating-bits" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          style={
            {
              "--i": i,
              left: `${(i * 29 + 7) % 96}%`,
              animationDelay: `${-(i % 7)}s`,
            } as React.CSSProperties
          }
        >
          {i % 3 === 0 ? (hearts ? "♥" : "✦") : <i className="petal" />}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [scene, setScene] = useState<Scene>("intro");
  const [forest, setForest] = useState(0);
  const [collected, setCollected] = useState<Flower[]>([]);
  const [board, setBoard] = useState(puzzle);
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [bossDefeated, setBossDefeated] = useState(false);
  const [wrap, setWrap] = useState<"pink" | "hero">("pink");
  const [ribbon, setRibbon] = useState("🎀");
  const [sticker, setSticker] = useState("⭐");
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const musicRef = useRef<HTMLAudioElement | null>(null);

  const tone = (frequency: number, duration = 0.12, delay = 0, volume = 0.045) => {
    if (muted) return;
    const context = audioRef.current;
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, context.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      context.currentTime + delay + duration,
    );
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(context.currentTime + delay);
    oscillator.stop(context.currentTime + delay + duration + 0.03);
  };

  const playSfx = (type: "pop" | "flower" | "victory") => {
    const notes =
      type === "pop" ? [660] : type === "flower" ? [784, 988] : [523, 659, 784, 1047];
    notes.forEach((note, i) => tone(note, 0.16, i * 0.1, 0.06));
  };

  const startAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new AudioContext();
    }
    if (!musicRef.current) {
      const music = new Audio("/made-in-japan.mp3");
      music.loop = true;
      music.volume = 0.28;
      musicRef.current = music;
    }
    if (!muted) {
      if (audioRef.current.state === "suspended") void audioRef.current.resume();
      void musicRef.current.play().catch(() => undefined);
    }
  };

  const switchMusic = (source: string) => {
    if (musicRef.current?.src.endsWith(source)) return;
    musicRef.current?.pause();
    const music = new Audio(source);
    music.loop = true;
    music.volume = 0.28;
    musicRef.current = music;
    if (!muted) void music.play().catch(() => undefined);
  };

  useEffect(() => {
    return () => {
      musicRef.current?.pause();
      audioRef.current?.close();
    };
  }, []);

  const press = (callback: () => void) => {
    startAudio();
    playSfx("pop");
    callback();
  };

  const collect = (flower: Flower) => {
    if (collected.some((item) => item.id === flower.id)) return;
    startAudio();
    playSfx("flower");
    setCollected((items) => [...items, flower]);
  };

  const forestFlowers = forests[forest].flowers;
  const forestDone = forestFlowers.every((flower) =>
    collected.some((item) => item.id === flower.id),
  );

  const enterNumber = (number: number) => {
    if (selected === null || puzzle[selected] !== 0) return;
    const next = [...board];
    next[selected] = number;
    setBoard(next);
    setWrong((items) => items.filter((index) => index !== selected));
    playSfx("pop");
  };

  const hint = () => {
    const target =
      selected !== null && puzzle[selected] === 0 && board[selected] !== solution[selected]
        ? selected
        : board.findIndex((value, index) => value !== solution[index]);
    if (target < 0) return;
    const next = [...board];
    next[target] = solution[target];
    setBoard(next);
    setSelected(target);
    setWrong((items) => items.filter((index) => index !== target));
      setMessage("แอบกระซิบคำตอบให้ 1 ช่อง ✨");
    playSfx("flower");
  };

  const checkBoard = () => {
    const mistakes = board
      .map((value, index) => (value !== 0 && value !== solution[index] ? index : -1))
      .filter((index) => index >= 0);
    const empty = board.some((value) => value === 0);
    setWrong(mistakes);
    if (mistakes.length) {
      setMessage(`มี ${mistakes.length} ช่องที่มั่วยุ ลองอีกทีนะะ`);
    } else if (empty) {
      setMessage("ถูกทุกช่องแล้ว! เหลืออีกนิดเดียวเองง");
    } else {
      setBossDefeated(true);
      setMessage("ผ่านละอ้วนน");
      playSfx("victory");
    }
  };

  const currentChapter =
    scene === "intro"
      ? 1
      : scene === "forest"
        ? 2
        : scene === "boss"
          ? 3
          : scene === "bouquet"
            ? 4
            : 5;

  return (
    <main className={`app ${scene === "finale" ? "pink-finale" : ""}`} onPointerDown={startAudio}>
      <FloatingBits hearts={scene === "finale"} />
      <header className="topbar">
        <div className="brand">
          <span className="brand-star">★</span>
          <span>ดอกไม้ของไอ้มอร์แกน</span>
        </div>
        <div className="chapter">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i + 1 <= currentChapter ? "active" : ""} />
          ))}
          <small>{currentChapter}/5</small>
        </div>
        <button
          className="sound-button"
          onClick={(event) => {
            event.stopPropagation();
            if (!audioRef.current) startAudio();
            const nextMuted = !muted;
            setMuted(nextMuted);
            if (nextMuted) {
              void audioRef.current?.suspend();
              musicRef.current?.pause();
            } else {
              void audioRef.current?.resume();
              void musicRef.current?.play().catch(() => undefined);
            }
          }}
          aria-label={muted ? "เปิดเสียง" : "ปิดเสียง"}
        >
          {muted ? "🔇 เปิดเสียง" : "♫ ปิดเสียง"}
        </button>
      </header>

      {scene === "intro" && (
        <section className="scene intro-scene">
          <div className="sun" /><div className="cloud c1" /><div className="cloud c2" /><div className="cloud c3" />
          <Tree className="intro-tree" />
          <div className="storybook-card">
            <p className="eyebrow">เช้าวันนึงง…</p>
            <p className="story-copy">
              มอร์แกนกำลังจะเอาดอกไม้<br />ไปให้พี่เพ้นน<br />แต่ยังก่อนน มีตัวไรไม่รู้ฉกช่อดอกไม้ไปแล้วไออ้วน
            </p>
            <button className="primary-button" onClick={() => press(() => setScene("forest"))}>
              ไปเกบใหม่ดีกว่าไออ้วน <span>➜</span>
            </button>
          </div>
          <div className="intro-characters">
            <div className="flower-gift"><Bouquet flowers={["🌷","🌼","🌸","🌻"]} wrap="pink" ribbon="🎀" sticker="⭐" /></div>
            <Character kind="morgan" label="มอร์แกน" mood="walk" />
            <Character kind="paint" label="พี่เพ้น" />
            <div className="demon-run">
              <Character kind="demon" label="ปีศาจ" />
              <span className="stolen"><Bloom icon="🌷" size={46} /></span>
            </div>
          </div>
          <div className="ground">
            <span><Bloom icon="🌷" size={40} /></span><span><Bloom icon="🌼" size={34} /></span><span><Bloom icon="🌸" size={38} /></span><span><Bloom icon="🌻" size={42} /></span>
          </div>
        </section>
      )}

      {scene === "forest" && (
        <section className={`scene forest-scene ${forests[forest].className}`}>
          <div className="forest-heading">
            <p className="eyebrow">{forest + 1} / {forests.length}</p>
            <h2>{forests[forest].name}</h2>
            <p>{forests[forest].subtitle}</p>
          </div>
          <div className="scenery" aria-hidden="true">
            <div className="hill h1" /><div className="hill h2" />
            <Tree className="t1" /><Tree className="t2" /><Tree className="t3" />
            {forests[forest].className === "mushroom" && <><Mushroom className="mush m1" /><Mushroom className="mush m2" /><Mushroom className="mush m3" /></>}
            {forests[forest].className === "crystal" && <><Crystal className="gem g1" /><Crystal className="gem g2" /><Crystal className="gem g3" /></>}
            {forests[forest].className === "meadow" && <Rainbow className="rainbow" />}
          </div>
          <div className="flower-spots">
            {forestFlowers.map((flower, i) => {
              const got = collected.some((item) => item.id === flower.id);
              return (
                <button
                  key={flower.id}
                  className={`flower-spot spot-${i + 1} ${got ? "collected" : ""}`}
                  onClick={() => collect(flower)}
                  aria-label={`เก็บ${flower.name}`}
                >
                  <span className="glow" />
                  <span className="flower-icon">{got ? "✓" : <Bloom icon={flower.icon} size={72} />}</span>
                  <small>{got ? "เก็บแล้ว!" : flower.name}</small>
                </button>
              );
            })}
          </div>
          <Character kind="morgan" label="มอร์แกน" mood={forestDone ? "happy" : ""} />
          <div className="basket-panel">
            <span className="basket"><Basket /></span>
            <div>
              <b>ตะกร้าของไอ้มอร์แกน</b>
              <div className="basket-items">
                {collected.length ? collected.map((item) => <span key={item.id}><Bloom icon={item.icon} size={30} /></span>) : <small>ยังว่างอยู่เลย...</small>}
              </div>
            </div>
            {forestDone && (
              <button
                className="primary-button compact"
                onClick={() =>
                  press(() => {
                    if (forest < forests.length - 1) setForest((value) => value + 1);
                    else setScene("boss");
                  })
                }
              >
                {forest < forests.length - 1 ? "ไปป่าถัดไปป" : "ถัดไปไม่ค่อยเหมือนป่าเลยอ้วน"} ➜
              </button>
            )}
          </div>
        </section>
      )}

      {scene === "boss" && (
        <section className="scene boss-scene">
          <div className="boss-copy">
            <p className="eyebrow">เห้ย ไอตัวนี้ไง ปีศาจมันชวนไออ้วนเล่น565665</p>
            <h2>คือไรอะ55555 คนโหดเล่นให้ดูหน่อย</h2>
          </div>
          <div className="boss-layout">
            <div className="boss-side">
              <Character
                kind="demon"
                label="ปีศาจ"
                mood={bossDefeated ? "defeated" : board.filter(Boolean).length > 65 ? "panic" : ""}
              />
            </div>
            <div className="sudoku-wrap">
              <div className="sudoku" role="grid" aria-label="ตารางซูโดกุ">
                {board.map((value, index) => (
                  <button
                    key={index}
                    className={`${puzzle[index] ? "given" : ""} ${selected === index ? "selected" : ""} ${wrong.includes(index) ? "wrong" : ""}`}
                    onClick={() => puzzle[index] === 0 && setSelected(index)}
                  >
                    {value || ""}
                  </button>
                ))}
              </div>
              <div className="keypad">
                {Array.from({ length: 9 }, (_, i) => (
                  <button key={i} onClick={() => enterNumber(i + 1)}>{i + 1}</button>
                ))}
              </div>
              {message && <p className="game-message">{message}</p>}
              <div className="sudoku-actions">
                <button className="secondary-button" onClick={hint}>✦ ขอคำใบ้</button>
                <button className="primary-button compact" onClick={checkBoard}>ตรวจสอบคำตอบ</button>
              </div>
              {bossDefeated && (
                <button className="continue-button" onClick={() => press(() => setScene("bouquet"))}>
                  จัดช่อกัน! ➜
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {scene === "bouquet" && (
        <section className="scene bouquet-scene">
          <div className="bouquet-heading">
            <p className="eyebrow">จัดดอกไม้ของไอ้มอร์แกน</p>
            <h2>จัดไว้ให้อ้วนนั่นแหละะ</h2>
          </div>
          <div className="arrange-layout">
            <Bouquet className="bouquet-art" flowers={collected.map((f) => f.icon)} wrap={wrap} ribbon={ribbon} sticker={sticker} />
            <div className="choices">
              <div className="choice-group">
                <h3>1. เลือกกระดาษห่อ</h3>
                <div className="choice-row">
                  <button className={wrap === "pink" ? "chosen" : ""} onClick={() => { setWrap("pink"); playSfx("pop"); }}>
                    <span className="swatch pink-swatch" /> ชมพูพาสเทล
                  </button>
                  <button className={wrap === "hero" ? "chosen" : ""} onClick={() => { setWrap("hero"); playSfx("pop"); }}>
                    <span className="swatch hero-swatch">★</span> แดง–เหลือง
                  </button>
                </div>
              </div>
              <div className="choice-group">
                <h3>2. ผูกโบ</h3>
                <div className="choice-row icon-options">
                  {["🎀", "💛", "🩵"].map((item) => <button key={item} className={ribbon === item ? "chosen" : ""} onClick={() => setRibbon(item)}>{item}</button>)}
                </div>
              </div>
              <div className="choice-group">
                <h3>3. ติดสติกเกอร์</h3>
                <div className="choice-row icon-options">
                  {["⭐", "♥", "⚡"].map((item) => <button key={item} className={sticker === item ? "chosen" : ""} onClick={() => setSticker(item)}>{item}</button>)}
                </div>
              </div>
              <button className="primary-button finish" onClick={() => press(() => { setScene("finale"); switchMusic("/love.mp3"); playSfx("victory"); })}>
                เสร็จเรียบร้อย ✦
              </button>
            </div>
          </div>
        </section>
      )}

      {scene === "finale" && (
        <section className="scene finale-scene">
          <div className="finale-rays" />
          <p className="eyebrow">ดอกไม้เส้ดแล้วว ที่อ้วนเลือกไว้</p>
          <Bouquet className="bouquet-art final-art" flowers={collected.map((f) => f.icon)} wrap={wrap} ribbon={ribbon} sticker={sticker} />
          <div className="final-message">
            <span className="tiny-heart">♥</span>
            <h1>มอร์แกนให้พี่เพ้นนะคับ<br />อยากให้ไออ้วนยิ้มเย้อๆ</h1>
          </div>
          <button className="replay" onClick={() => window.location.reload()}>↻ เล่นอีกครั้ง</button>
        </section>
      )}
    </main>
  );
}

export default App;
