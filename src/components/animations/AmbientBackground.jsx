"use client";

const HEARTS = [
  { id: 1, left: "12%", size: 18, duration: 9, delay: "-2s", keyframe: "fayrozRiseLeft" },
  { id: 2, left: "27%", size: 15, duration: 11, delay: "-6s", keyframe: "fayrozRiseRight" },
  { id: 3, left: "43%", size: 20, duration: 10, delay: "-4s", keyframe: "fayrozRiseLeft" },
  { id: 4, left: "59%", size: 16, duration: 12, delay: "-8s", keyframe: "fayrozRiseRight" },
  { id: 5, left: "75%", size: 19, duration: 9.5, delay: "-3s", keyframe: "fayrozRiseLeft" },
  { id: 6, left: "88%", size: 16, duration: 11.5, delay: "-7s", keyframe: "fayrozRiseRight" },
];

const SPARKLES = [
  { id: 1, left: "20%", size: 6, duration: 8, delay: "-2s", color: "#D9BD91" },
  { id: 2, left: "50%", size: 7, duration: 10, delay: "-5s", color: "#D99AAA" },
  { id: 3, left: "68%", size: 6, duration: 9, delay: "-3s", color: "#D9BD91" },
  { id: 4, left: "83%", size: 5, duration: 11, delay: "-7s", color: "#D99AAA" },
];

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      style={{ zIndex: 0 }}
    >
      <style>{`
        @keyframes fayrozRiseLeft {
          0% {
            transform: translate3d(0px, 0px, 0px) rotate(0deg);
            opacity: 0;
          }
          18% {
            transform: translate3d(4px, -18vh, 0px) rotate(4deg);
            opacity: 0;
          }
          32% {
            opacity: 0.75;
          }
          65% {
            transform: translate3d(12px, -68vh, 0px) rotate(12deg);
            opacity: 0.75;
          }
          88% {
            opacity: 0.35;
          }
          100% {
            transform: translate3d(0px, -112vh, 0px) rotate(-6deg);
            opacity: 0;
          }
        }

        @keyframes fayrozRiseRight {
          0% {
            transform: translate3d(0px, 0px, 0px) rotate(0deg);
            opacity: 0;
          }
          18% {
            transform: translate3d(-4px, -18vh, 0px) rotate(-4deg);
            opacity: 0;
          }
          32% {
            opacity: 0.75;
          }
          65% {
            transform: translate3d(-12px, -68vh, 0px) rotate(-12deg);
            opacity: 0.75;
          }
          88% {
            opacity: 0.35;
          }
          100% {
            transform: translate3d(0px, -112vh, 0px) rotate(6deg);
            opacity: 0;
          }
        }

        @keyframes fayrozDotRise {
          0% {
            transform: translate3d(0px, 0px, 0px);
            opacity: 0;
          }
          20% {
            transform: translate3d(0px, -20vh, 0px);
            opacity: 0;
          }
          35% {
            opacity: 0.7;
          }
          85% {
            opacity: 0.5;
          }
          100% {
            transform: translate3d(0px, -112vh, 0px);
            opacity: 0;
          }
        }
      `}</style>

      {/* إضاءة وردية ناعمة */}
      <div
        style={{
          position: "absolute",
          top: "-120px",
          left: "50%",
          transform: "translateX(-50%) translateZ(0)",
          width: "520px",
          height: "520px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(245,220,227,0.75) 0%, rgba(255,249,245,0) 70%)",
        }}
      />

      {/* إضاءة ذهبية خفيفة */}
      <div
        style={{
          position: "absolute",
          bottom: "-140px",
          right: "-80px",
          width: "420px",
          height: "420px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(217,189,145,0.3) 0%, rgba(255,249,245,0) 72%)",
        }}
      />

      {/* نقاط مضيئة صاعدة */}
      {SPARKLES.map((s) => (
        <span
          key={`sparkle-${s.id}`}
          style={{
            position: "absolute",
            left: s.left,
            bottom: "-20px",
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: "9999px",
            backgroundColor: s.color,
            animation: `fayrozDotRise ${s.duration}s linear ${s.delay} infinite`,
          }}
        />
      ))}

      {/* قلوب تطلع من تحت وتظهر بعد بداية الصعود */}
      {HEARTS.map((h) => (
        <div
          key={`heart-${h.id}`}
          style={{
            position: "absolute",
            left: h.left,
            bottom: "-30px",
            color: "#D99AAA",
            animation: `${h.keyframe} ${h.duration}s ease-in-out ${h.delay} infinite`,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
}