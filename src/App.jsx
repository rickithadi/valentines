import { useState, useEffect, useRef } from "react";

const LETTERS = [
  {
    label: "For when you need to know",
    message:
      "You are the most extraordinary person I have ever known. Your energy makes even the smallest moments feel like everything — sometimes overwhelming but I never want to stop noticing.",
    accent: "#e8c4b8",
  },
  {
    label: "For when you forget",
    message:
      "You are so much stronger than you think, much stronger than me. I value and appreciate you and want you to not doubt it.",
    accent: "#c9b8d9",
  },
  {
    label: "For when you doubt us",
    message:
      "There is no version of my future that doesn't have you in it. Not because I need you(I do) — but because choosing you, every single day, is the easiest and best decision I've ever made.",
    accent: "#d9b8c4",
  },
  {
    label: "For right now",
    message:
      "Happy Valentine's Day, my love. You are my favourite person, my best friend, my home. Thank you for being you. Thank you for choosing me. I love you endlessly.",
    accent: "#e8c4b8",
  },
];

function useOnScreen(ref, threshold = 0.3) {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return isVisible;
}

function TimeCounter({ mounted }) {
  const START = new Date("2024-06-23T00:00:00");
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = now - START;
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const months = Math.floor(days / 30.44);
  const remainingDays = days - Math.floor(months * 30.44);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        opacity: mounted ? 1 : 0,
        transition: "opacity 1.5s ease",
        transitionDelay: "1.5s",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 11,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "#b8a99a",
          marginBottom: 10,
        }}
      >
        Together for
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "4px 6px",
          alignItems: "baseline",
          justifyContent: "center",
          fontFamily: "'Cormorant Garamond', serif",
          color: "#4a433d",
          maxWidth: 360,
          margin: "0 auto",
        }}
      >
        {[
          { value: months, label: "months" },
          { value: remainingDays, label: "days" },
          { value: hours, label: "hrs" },
          { value: minutes, label: "min" },
          { value: seconds, label: "sec" },
        ].map((unit, i) => (
          <div key={unit.label} style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
            <span
              style={{
                fontSize: "clamp(18px, 4vw, 26px)",
                fontWeight: 300,
                letterSpacing: "-0.02em",
                minWidth: unit.label === "months" ? undefined : "1.4em",
                textAlign: "center",
                display: "inline-block",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {unit.label === "months" ? unit.value : pad(unit.value)}
            </span>
            <span
              style={{
                fontSize: "clamp(8px, 1.8vw, 10px)",
                letterSpacing: "0.12em",
                color: "#b8a99a",
                textTransform: "uppercase",
              }}
            >
              {unit.label}
            </span>
            {i < 4 && (
              <span style={{ color: "#d5cec6", margin: "0 2px", fontSize: "clamp(14px, 3vw, 18px)", fontWeight: 300 }}>
                ·
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Letter({ letter, index, total }) {
  const ref = useRef(null);
  const isVisible = useOnScreen(ref, 0.25);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: "0.1s",
        maxWidth: 560,
        margin: "0 auto",
        padding: "0 24px",
        marginBottom: index < total - 1 ? 100 : 0,
      }}
    >
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          cursor: "pointer",
          position: "relative",
          userSelect: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: letter.accent,
              flexShrink: 0,
              boxShadow: `0 0 12px ${letter.accent}88`,
            }}
          />
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 13,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#a09488",
            }}
          >
            {letter.label}
          </span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: "linear-gradient(90deg, #d5cec6 0%, transparent 100%)",
            }}
          />
          <span
            style={{
              fontSize: 18,
              color: "#c5bdb5",
              transition: "transform 0.4s ease",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              display: "inline-block",
            }}
          >
            &#9661;
          </span>
        </div>

        <div
          style={{
            maxHeight: isOpen ? 400 : 0,
            opacity: isOpen ? 1 : 0,
            overflow: "hidden",
            transition: "max-height 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease",
          }}
        >
          <div
            style={{
              padding: "24px clamp(16px, 4vw, 32px)",
              background: `linear-gradient(135deg, ${letter.accent}15 0%, ${letter.accent}08 100%)`,
              borderRadius: 16,
              borderLeft: `3px solid ${letter.accent}60`,
              position: "relative",
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 20,
                lineHeight: 1.75,
                color: "#4a433d",
                margin: 0,
                fontWeight: 400,
                fontStyle: "italic",
              }}
            >
              {letter.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const REASONS = [
  "The way you make me feel safe and loved even on my worst days",
  "How you always steal the blanket but deny it completely",
  "Your childlike wonder",
  "The way you never go quiet",
  "How you pick your skin and nails and complain that they are broken",
  "How you value your friendships so deeply and make time for them no matter what",
  "Your emotional intelligence, empathy and intensity",
  "How seriously you take surfskating",
  "You being athletic asf",
  "How you are so effortlessly stylish and always look amazing",
  "How you make me want to be a better person",
  "How you stress me out but I also can't imagine life without you",
];

function Reason({ text, index }) {
  const ref = useRef(null);
  const isVisible = useOnScreen(ref, 0.3);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateX(0)"
          : `translateX(${isEven ? "-30px" : "30px"})`,
        transition:
          "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: "0.05s",
        display: "flex",
        alignItems: "baseline",
        gap: 16,
        marginBottom: 36,
        maxWidth: 500,
        marginLeft: isEven ? 0 : "auto",
        marginRight: isEven ? "auto" : 0,
        textAlign: isEven ? "left" : "right",
        flexDirection: isEven ? "row" : "row-reverse",
      }}
    >
      <span
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 32,
          fontWeight: 300,
          color: "#e8c4b860",
          lineHeight: 1,
          flexShrink: 0,
          minWidth: 32,
          textAlign: "center",
        }}
      >
        {index + 1}
      </span>
      <p
        style={{
          fontFamily: "'Lora', serif",
          fontSize: 16,
          lineHeight: 1.7,
          color: "#5e564f",
          margin: 0,
        }}
      >
        {text}
      </p>
    </div>
  );
}

function FloatingPetal({ delay, left }) {
  return (
    <div
      style={{
        position: "fixed",
        left: `${left}%`,
        top: -30,
        width: 8,
        height: 12,
        borderRadius: "50% 50% 50% 0",
        background: "linear-gradient(135deg, #e8c4b8 0%, #d9b8c4 100%)",
        opacity: 0.25,
        animation: `petalFall ${14 + Math.random() * 10}s linear infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

export default function ValentineForSophie() {
  const heroRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const petals = Array.from({ length: 12 }, (_, i) => ({
    delay: i * 2.2,
    left: 5 + Math.random() * 90,
  }));

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#faf8f5",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');

        @keyframes petalFall {
          0% {
            transform: translateY(-30px) rotate(0deg) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 0.25;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(105vh) rotate(720deg) translateX(80px);
            opacity: 0;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gentlePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }

        @keyframes drawLine {
          from { width: 0; }
          to { width: 80px; }
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        ::selection {
          background: #e8c4b888;
          color: #4a433d;
        }
      `}</style>

      {/* Floating petals */}
      {petals.map((p, i) => (
        <FloatingPetal key={i} delay={p.delay} left={p.left} />
      ))}

      {/* Subtle grain overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Hero */}
      <div
        ref={heroRef}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
          padding: "40px 24px",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            width: 320,
            height: 320,
            borderRadius: "50%",
            border: "1px solid #e8c4b830",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) rotate(${scrollY * 0.02}deg)`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 240,
            height: 240,
            borderRadius: "50%",
            border: "1px solid #d9b8c420",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) rotate(-${scrollY * 0.03}deg)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "all 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 13,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#b8a99a",
              marginBottom: 24,
            }}
          >
            February 14, 2026
          </p>

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(40px, 8vw, 72px)",
              fontWeight: 300,
              color: "#4a433d",
              lineHeight: 1.15,
              marginBottom: 20,
              letterSpacing: "-0.02em",
            }}
          >
            For Sophie
          </h1>

          <div
            style={{
              width: 80,
              height: 1,
              background: "linear-gradient(90deg, transparent, #d9b8c4, transparent)",
              margin: "0 auto 24px",
              animation: mounted ? "drawLine 1.5s ease forwards" : "none",
              animationDelay: "0.6s",
            }}
          />

          <p
            style={{
              fontFamily: "'Lora', serif",
              fontSize: 17,
              color: "#8a8078",
              fontStyle: "italic",
              maxWidth: 380,
              lineHeight: 1.7,
              margin: "0 auto",
            }}
          >
            A few things I need you to know,
            <br />
            written from my heart to yours.
          </p>
        </div>

        <TimeCounter mounted={mounted} />
      </div>

      {/* Letters section */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 40,
          paddingBottom: 120,
        }}
      >
        {LETTERS.map((letter, i) => (
          <Letter
            key={i}
            letter={letter}
            index={i}
            total={LETTERS.length}
          />
        ))}
      </div>

      {/* Reasons section */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "40px 24px 120px",
          maxWidth: 600,
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 13,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#b8a99a",
              marginBottom: 16,
            }}
          >
            And in case you were wondering
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 5vw, 42px)",
              fontWeight: 300,
              color: "#4a433d",
              letterSpacing: "-0.01em",
            }}
          >
            {REASONS.length} Reasons I Love You
          </h2>
          <div
            style={{
              width: 50,
              height: 1,
              background: "linear-gradient(90deg, transparent, #e8c4b8, transparent)",
              margin: "20px auto 0",
            }}
          />
        </div>

        {REASONS.map((reason, i) => (
          <Reason key={i} text={reason} index={i} />
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          paddingBottom: 80,
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: 40,
            height: 1,
            background: "linear-gradient(90deg, transparent, #d9b8c4, transparent)",
            margin: "0 auto 28px",
          }}
        />
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 15,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#b8a99a",
          }}
        >
          Forever yours
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 28,
            fontWeight: 300,
            color: "#4a433d",
            marginTop: 8,
            fontStyle: "italic",
          }}
        >
         simp Hadi
        </p>

        <div style={{ marginTop: 40, opacity: 0.2 }}>
          <svg width="24" height="22" viewBox="0 0 24 22" fill="#d9b8c4">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
