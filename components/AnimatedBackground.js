"use client";

import { useMemo } from "react";
import Particles from "@tsparticles/react";

export default function AnimatedBackground() {
  const options = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },

      background: {
        color: {
          value: "transparent",
        },
      },

      fpsLimit: 60,

      particles: {
        number: {
          value: 55,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },

        color: {
          value: ["#8b5cf6", "#a855f7", "#c084fc"],
        },

        shape: {
          type: "circle",
        },

        opacity: {
          value: {
            min: 0.15,
            max: 0.65,
          },
          animation: {
            enable: true,
            speed: 0.5,
            minimumValue: 0.1,
            sync: false,
          },
        },

        size: {
          value: {
            min: 1,
            max: 3,
          },
        },

        links: {
          enable: true,

          distance: 150,

          color: "#8b5cf6",

          opacity: 0.18,

          width: 1,
        },

        move: {
          enable: true,

          speed: 0.35,

          direction: "none",

          random: true,

          straight: false,

          outModes: {
            default: "bounce",
          },
        },
      },

      interactivity: {
        detectsOn: "window",

        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },

          resize: {
            enable: true,
          },
        },

        modes: {
          grab: {
            distance: 180,

            links: {
              opacity: 0.4,
            },
          },
        },
      },

      detectRetina: true,
    }),
    []
  );

 return (
  <div className="animated-background">

    {/* Glowing Background Dots */}
    <div className="glow-dot dot-1"></div>
    <div className="glow-dot dot-2"></div>
    <div className="glow-dot dot-3"></div>
    <div className="glow-dot dot-4"></div>
    <div className="glow-dot dot-5"></div>
    <div className="glow-dot dot-6"></div>
    <div className="glow-dot dot-7"></div>
    <div className="glow-dot dot-8"></div>
    <div className="glow-dot dot-9"></div>
    <div className="glow-dot dot-10"></div>
    <div className="glow-dot dot-11"></div>
    <div className="glow-dot dot-12"></div>

    <Particles
      id="portfolio-particles"
      options={options}
    />

  </div>
);
}