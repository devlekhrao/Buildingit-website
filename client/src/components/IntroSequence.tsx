import { useEffect, useRef, useState } from "react";

const SUFFIXES = [
  "tools.",
  "software.",
  "AI.",
  "security.",
  "fintech.",
  "logistics.",
  "platforms.",
  "ecosystems.",
];

const INTRO_LOGOS = [
  { name: "Empty OS", key: "empty" },
  { name: "Black Hole", key: "Ethan" },
  { name: "Three Pillars", key: "threepillars" },
  { name: "Jyanipur", key: "jyanipur" },
  { name: "ZX", key: "zx" },
  { name: "Grid", key: "grid" },
  { name: "FirstFeedback", key: "firstfeedback" },
  { name: "givemetea*", key: "givemetea" },
  { name: "Bitmate", key: "bitmate" },
];

type Stage = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

const SUFFIX_INTERVAL_MS = 750;
const SUFFIX_CYCLE_MS = SUFFIX_INTERVAL_MS * SUFFIXES.length;

const EASE_SPRING = "cubic-bezier(0.175, 0.885, 0.32, 1.1)";
const EASE_SMOOTH = "cubic-bezier(0.22, 1, 0.36, 1)";
const TYPE_WORD_MS = 400;

interface IntroSequenceProps {
  onComplete: () => void;
}

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [stage, setStage] = useState<Stage>(0);
  const [suffixIdx, setSuffixIdx] = useState(0);
  const [typedWords, setTypedWords] = useState(0);
  const [showLogos, setShowLogos] = useState(false);
  const [activeWaveIdx, setActiveWaveIdx] = useState<number>(-1);
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);
  const [flying, setFlying] = useState(false);
  const completedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finish();
      return;
    }

    const t = timersRef.current;

    const tSuffixStart = 600;
    const tSuffixEnd = tSuffixStart + SUFFIX_CYCLE_MS;
    const tBoxHide = tSuffixEnd;
    const tHeadline = tBoxHide + 600;
    const tType1 = tHeadline + TYPE_WORD_MS * 1;
    const tType2 = tHeadline + TYPE_WORD_MS * 2;
    const tType3 = tHeadline + TYPE_WORD_MS * 3;
    const tFly = tType3 + 900;
    const tDockIn = tFly + 700;
    const waveStepMs = 650;
    const waveStartOffset = 400;
    const tDockOut = tDockIn + waveStartOffset + INTRO_LOGOS.length * waveStepMs + 900;
    const tDone = tDockOut + 600;

    t.push(setTimeout(() => setStage(1), tSuffixStart));
    t.push(setTimeout(() => setStage(2), tBoxHide));
    t.push(setTimeout(() => setStage(3), tHeadline));
    t.push(setTimeout(() => setTypedWords(1), tType1));
    t.push(setTimeout(() => setTypedWords(2), tType2));
    t.push(setTimeout(() => setTypedWords(3), tType3));
    t.push(setTimeout(() => setStage(6), tFly));
    t.push(setTimeout(() => setFlying(true), tFly + 50));
    t.push(setTimeout(() => setShowLogos(true), tDockIn));
    INTRO_LOGOS.forEach((_, idx) => {
      t.push(setTimeout(() => setActiveWaveIdx(idx), tDockIn + waveStartOffset + idx * waveStepMs));
    });
    t.push(setTimeout(() => setActiveWaveIdx(-1), tDockIn + waveStartOffset + INTRO_LOGOS.length * waveStepMs + 300));
    t.push(setTimeout(() => setStage(7), tDockOut));
    t.push(setTimeout(() => finish(), tDone));

    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stage !== 1) return;
    const id = setInterval(() => {
      setSuffixIdx((prev) => {
        if (prev >= SUFFIXES.length - 1) {
          clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, SUFFIX_INTERVAL_MS);
    return () => clearInterval(id);
  }, [stage]);

  const slotMachineVisible = stage === 1;
  const pillRowVisible = stage >= 3;

  const anglePerItem = 360 / SUFFIXES.length;
  const cylinderRadius = "1.7em";

  return (
    <>
      <style>{`
        .blueprint-bg-intro {
          background-image: 
            linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
          background-size: 24px 24px;
        }
      `}</style>

      <div
        className={`fixed inset-0 z-[100] overflow-hidden select-none transition-opacity duration-1000 bg-white ${
          stage === 7 ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 blueprint-bg-intro" />

        <div
          className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10"
          style={{
            transform: flying
              ? "translateY(40px) scale(0.98)"
              : "translateY(0px) scale(1)",
            opacity: flying ? 0 : 1,
            transition: `transform 1s ${EASE_SMOOTH}, opacity 0.8s ease-out`,
            willChange: "transform, opacity",
          }}
        >
          <div className="flex flex-col items-start w-full max-w-max mx-auto">
            <div className="flex items-center">
              <span className="text-[6.5vw] sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-black whitespace-nowrap">
                You name it.
              </span>

              <div
                className={`transition-all duration-700 flex items-center ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  slotMachineVisible
                    ? "max-w-[900px] opacity-100 ml-2 sm:ml-5"
                    : "max-w-0 opacity-0 ml-0"
                }`}
              >
                <div
                  className="bg-white border border-black/15 relative flex items-center box-border"
                  style={{
                    fontSize: "clamp(1.25rem, 6.5vw, 5.5rem)",
                    borderRadius: "0.4em",
                    height: "1.45em",
                    perspective: "800px",
                    boxShadow: "inset 0px 6px 14px rgba(0,0,0,0.06)",
                  }}
                >
                  <span className="font-bold tracking-tighter px-4 sm:px-8 text-transparent select-none pointer-events-none invisible">
                    ecosystems.
                  </span>

                  <div
                    className="absolute inset-0 px-4 sm:px-8"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 75%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,1) 75%, transparent 100%)",
                    }}
                  >
                    <div
                      className="absolute inset-x-4 sm:inset-x-8 top-0 h-full"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: `translateZ(-${cylinderRadius}) rotateX(${
                          suffixIdx * anglePerItem
                        }deg)`,
                        transition: `transform 650ms ${EASE_SPRING}`,
                      }}
                    >
                      {SUFFIXES.map((word, idx) => (
                        <span
                          key={idx}
                          className="absolute top-0 left-0 w-full h-full font-bold tracking-tighter text-black flex items-center leading-none"
                          style={{
                            transform: `rotateX(-${
                              idx * anglePerItem
                            }deg) translateZ(${cylinderRadius})`,
                            backfaceVisibility: "hidden",
                            WebkitFontSmoothing: "antialiased",
                          }}
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`flex items-center overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                pillRowVisible
                  ? "max-h-[300px] opacity-100 mt-2 sm:mt-5"
                  : "max-h-0 opacity-0 mt-0"
              }`}
            >
              <div className="flex items-center ml-[8vw] sm:ml-28 lg:ml-[11rem]">
                <span className="text-[6.5vw] sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-black flex items-center whitespace-nowrap">
                  <span
                    style={{
                      opacity: typedWords >= 1 ? 1 : 0,
                      transform:
                        typedWords >= 1 ? "translateY(0)" : "translateY(10px)",
                      transition: `all 0.4s ${EASE_SMOOTH}`,
                    }}
                  >
                    We
                  </span>
                  <span
                    style={{
                      opacity: typedWords >= 2 ? 1 : 0,
                      transform:
                        typedWords >= 2 ? "translateY(0)" : "translateY(10px)",
                      transition: `all 0.4s ${EASE_SMOOTH}`,
                    }}
                  >
                    &nbsp;are&nbsp;
                  </span>
                </span>

                <div
                  className="flex items-center justify-center ml-2"
                  style={{
                    opacity: typedWords >= 3 ? 1 : 0,
                    transform: typedWords >= 3 ? "scale(1)" : "scale(0.85)",
                    transition: `opacity 0.6s ${EASE_SMOOTH}, transform 0.6s ${EASE_SPRING}`,
                  }}
                >
                  <img
                    src="/logo.png"
                    alt="buildingit"
                    className="h-[8vw] sm:h-24 md:h-28 w-auto object-contain"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ACT 2: ON EMPTY WHITE PAGE, BIG GLASSMORPHISM DOCK WITH DARK SQUIRCLE BOXES */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-10 sm:gap-14 px-4 z-20 transition-all duration-700 ${
            showLogos && stage !== 7
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <p className="text-xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black text-center max-w-4xl px-2">
            Building super-intelligence for every business domain
          </p>

          <div className="flex items-end gap-1.5 sm:gap-6 md:gap-8 px-3 sm:px-12 md:px-14 py-3.5 sm:py-8 md:py-10 rounded-[24px] sm:rounded-[42px] bg-white/70 backdrop-blur-2xl border border-black/10 shadow-[0_25px_70px_rgba(0,0,0,0.12)] max-w-full">
            {INTRO_LOGOS.map((logo, i) => {
              const focusIdx = hoveredDockIdx !== null ? hoveredDockIdx : activeWaveIdx;
              const dist = focusIdx >= 0 ? Math.abs(focusIdx - i) : 99;
              const isActive = dist === 0;
              const scale =
                dist === 0 ? 1.28 : dist === 1 ? 1.12 : dist === 2 ? 1.03 : 1;
              const translateY =
                dist === 0 ? -16 : dist === 1 ? -7 : dist === 2 ? -2 : 0;

              return (
                <div
                  key={logo.name}
                  onMouseEnter={() => setHoveredDockIdx(i)}
                  onMouseLeave={() => setHoveredDockIdx(null)}
                  className="relative flex flex-col items-center cursor-pointer"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    transition: `transform 500ms ${EASE_SPRING}`,
                    transformOrigin: "bottom center",
                  }}
                >
                  {isActive && (
                    <span className="absolute -top-9 sm:-top-11 px-2.5 sm:px-3 py-1 rounded-lg bg-black text-white text-[10px] sm:text-xs font-medium whitespace-nowrap shadow-md">
                      {logo.name}
                    </span>
                  )}
                  <div
                    className={`w-9 h-9 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-[10px] sm:rounded-[28px] border flex items-center justify-center p-1.5 sm:p-4 md:p-5 transition-colors duration-300 ${
                      isActive
                        ? "bg-black border-black shadow-[0_14px_32px_rgba(0,0,0,0.28)]"
                        : "bg-white border-black/15 shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
                    }`}
                  >
                    <img
                      src={
                        logo.key === "jyanipur"
                          ? "/logojyanipur.png"
                          : logo.key === "givemetea"
                          ? "/givemetea.svg"
                          : isActive
                          ? `/${logo.key}_white.png`
                          : `/${logo.key}_black.png`
                      }
                      alt={logo.name}
                      className={`w-full h-full object-contain transition-all duration-300 ${
                        (logo.key === "jyanipur" || logo.key === "givemetea") && isActive
                          ? "invert"
                          : ""
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={finish}
          className="fixed bottom-6 right-6 z-20 text-xs uppercase tracking-widest text-gray-500 hover:text-black transition-colors cursor-pointer px-4 py-2 border border-black/15 bg-white/80 backdrop-blur-sm"
        >
          Skip Intro →
        </button>
      </div>
    </>
  );
}
