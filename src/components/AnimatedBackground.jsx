import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  // Stars generated once, positioned around a center so the whole
  // group can rotate together like a slow spinning night sky.
  const stars = useMemo(() => {
    return Array.from({ length: 90 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 48 + 2; // % from center
      const size = Math.random() * 2.2 + 0.6;
      return {
        id: i,
        x: 50 + radius * Math.cos(angle),
        y: 50 + radius * Math.sin(angle),
        size,
        duration: 2 + Math.random() * 4,
        delay: Math.random() * 5,
      };
    });
  }, []);

  return (
    <div className=" fixed inset-0 overflow-hidden -z-10 bg-black"
    >
      {/* Pure black base */}
      <div className="absolute inset-0 bg-black" />

      {/* Subtle radial vignette so center feels a touch deeper */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,15,30,0.5)_0%,rgba(0,0,0,1)_70%)]" />

      {/* Rotating star field */}
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "50% 50%" }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 120,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              width: star.size,
              height: star.size,
              top: `${star.y}%`,
              left: `${star.x}%`,
              boxShadow: "0 0 6px rgba(255,255,255,0.8)",
            }}
            animate={{
              opacity: [0.15, 1, 0.15],
              scale: [1, 1.6, 1],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Second, slower counter-rotating layer for depth */}
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "50% 50%" }}
        animate={{ rotate: -360 }}
        transition={{
          duration: 200,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {Array.from({ length: 40 }).map((_, i) => {
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * 45 + 5;
          const size = Math.random() * 1.5 + 0.5;
          return (
            <motion.span
              key={`bg-star-${i}`}
              className="absolute rounded-full bg-sky-100"
              style={{
                width: size,
                height: size,
                top: `${50 + radius * Math.sin(angle)}%`,
                left: `${50 + radius * Math.cos(angle)}%`,
                opacity: 0.4,
              }}
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </motion.div>

      {/* Faint noise texture for a bit of grain (optional, remove if you want flat black) */}
      <div
        className="absolute inset-0 opacity-[0.02] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />
    </div>
  );
}
