"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HeroContent } from "@/types";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";

// The easing of an opening door — decisive, then settling.
const ARRIVAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Static film grain — a whisper of texture, no runtime animation cost.
const GRAIN_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

interface HeroSlideshowProps {
  hero: HeroContent;
  /** Full arrival sequence (curtain entrance) — homepage only. */
  arrival?: boolean;
}

export function HeroSlideshow({ hero, arrival = false }: HeroSlideshowProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const prefersReducedMotion = useReducedMotion();
  const finePointer = useMediaQuery("(pointer: fine)");

  const images = hero.slideshow_images || [];
  const animate = !prefersReducedMotion;

  // ------------------------------------------------------------------
  // Arrival curtain — shown once per session, only on the homepage,
  // never under reduced motion. Two bone panels part like a doorway.
  // ------------------------------------------------------------------
  const [curtainVisible, setCurtainVisible] = useState(false);

  useEffect(() => {
    if (!arrival || prefersReducedMotion) return;
    try {
      if (sessionStorage.getItem("ce-arrived")) return;
      sessionStorage.setItem("ce-arrived", "1");
    } catch {
      // Storage unavailable — still show the entrance once per mount.
    }
    setCurtainVisible(true);
    const timer = window.setTimeout(() => setCurtainVisible(false), 1500);
    return () => window.clearTimeout(timer);
  }, [arrival, prefersReducedMotion]);

  // Text begins lifting as the doors finish parting.
  const introDelay = curtainVisible ? 0.7 : 0.3;

  // ------------------------------------------------------------------
  // Depth — pointer parallax. The scene drifts with the cursor; the
  // words drift against it. Two layers at different rates = space.
  // Springs keep the movement slow and weighty, like looking around.
  // ------------------------------------------------------------------
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const scenePX = useSpring(pointerX, { stiffness: 40, damping: 18 });
  const scenePY = useSpring(pointerY, { stiffness: 40, damping: 18 });
  const sceneParallaxX = useTransform(scenePX, [-1, 1], [12, -12]);
  const sceneParallaxY = useTransform(scenePY, [-1, 1], [8, -8]);
  const textParallaxX = useTransform(scenePX, [-1, 1], [-8, 8]);
  const textParallaxY = useTransform(scenePY, [-1, 1], [-5, 5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!finePointer || !animate) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  // ------------------------------------------------------------------
  // Depth — scroll dolly. Scrolling moves you forward into the
  // property: the scene holds and grows while the words lift away.
  // This is also the transition into the rest of the page.
  // ------------------------------------------------------------------
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const dollyScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const dollyY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  if (!images.length && !hero.video_ref) return null;

  const onAutoplayTimeLeft = (
    s: SwiperType,
    time: number,
    progress: number,
  ) => {
    const currentProgressElement = progressRefs.current[s.realIndex];
    if (currentProgressElement) {
      currentProgressElement.style.width = `${(1 - progress) * 100}%`;
    }
  };

  return (
    <section
      ref={sectionRef}
      role="region"
      aria-label="Featured images slideshow"
      onPointerMove={handlePointerMove}
      className="relative w-full h-[100svh] overflow-hidden bg-surface-dark"
    >
      {/* visible to screen readers only — slide announcements */}
      {images.length > 1 && (
        <div className="sr-only" aria-live="polite">
          Slide {currentIndex + 1} of {images.length}
        </div>
      )}

      {/* DOLLY — scroll moves you into the property */}
      <motion.div
        className="absolute inset-0 z-10 will-change-transform"
        style={animate ? { scale: dollyScale, y: dollyY } : undefined}
      >
        {/* PARALLAX — the scene answers the cursor */}
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={
            animate ? { x: sceneParallaxX, y: sceneParallaxY } : undefined
          }
        >
          {hero.video_ref ? (
            /* Video arrival — when footage exists, it leads. */
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster={hero.video_poster_ref || images[0]?.image_ref}
            >
              <source src={hero.video_ref} type="video/mp4" />
            </video>
          ) : (
            <Swiper
              modules={animate ? [Autoplay, EffectFade] : [EffectFade]}
              effect="fade"
              speed={1400}
              fadeEffect={{ crossFade: true }}
              grabCursor={true}
              watchSlidesProgress={true}
              resistanceRatio={0.65}
              loop={images.length > 1}
              autoplay={
                animate
                  ? { delay: 6500, disableOnInteraction: false }
                  : false
              }
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setCurrentIndex(swiper.realIndex);
                progressRefs.current.forEach((el, i) => {
                  if (el && i !== swiper.realIndex) el.style.width = "0%";
                });
              }}
              onAutoplayTimeLeft={onAutoplayTimeLeft}
              className="absolute inset-0 w-full h-full"
            >
              {images.map((image, index) => (
                <SwiperSlide
                  key={image.image_ref}
                  className="w-full h-full overflow-hidden bg-black"
                >
                  {({ isActive, isPrev }) => (
                    <div className="relative w-full h-full">
                      <div
                        className={cn(
                          "absolute inset-0 w-full h-full transition-transform origin-center",
                          animate && (isActive || isPrev)
                            ? "animate-ken-burns"
                            : "",
                        )}
                        style={
                          {
                            "--ken-burns-duration": "10000ms",
                          } as React.CSSProperties
                        }
                      >
                        {image.mobile_image_ref ? (
                          <>
                            <Image
                              src={image.mobile_image_ref}
                              alt={image.alt_text || "Hero image"}
                              fill
                              priority={index === 0}
                              loading={index === 0 ? undefined : "lazy"}
                              className="object-cover object-center md:hidden"
                              sizes="100vw"
                            />
                            <Image
                              src={image.image_ref}
                              alt={image.alt_text || "Hero image"}
                              fill
                              /* Mobile keeps the sole `priority` (single LCP
                                 preload); desktop loads eagerly without a
                                 second preload link. */
                              loading={index === 0 ? "eager" : "lazy"}
                              fetchPriority={index === 0 ? "high" : "auto"}
                              className="object-cover object-center hidden md:block"
                              sizes="100vw"
                            />
                          </>
                        ) : (
                          <Image
                            src={image.image_ref}
                            alt={image.alt_text || "Hero image"}
                            fill
                            priority={index === 0}
                            loading={index === 0 ? undefined : "lazy"}
                            className="object-cover object-center"
                            sizes="100vw"
                          />
                        )}
                      </div>
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </motion.div>
      </motion.div>

      {/* ATMOSPHERE — one scrim, a quiet vignette, a breath of grain */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-overlay-dark via-black/10 to-transparent" />
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(23,23,23,0.28) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: GRAIN_TEXTURE }}
      />

      {/* WORDS — drift against the scene; lift away as you scroll in */}
      <motion.div
        className="absolute z-30 bottom-[48px] left-0 right-0 pointer-events-none"
        style={animate ? { opacity: contentOpacity, y: contentY } : undefined}
      >
        <motion.div
          className="pl-6 md:pl-[60px] pr-6"
          style={animate ? { x: textParallaxX, y: textParallaxY } : undefined}
        >
          <div className="max-w-[500px]">
            {hero.eyebrow_text && (
              <motion.div
                initial={animate ? { opacity: 0, y: 14 } : false}
                animate={animate ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, ease: ARRIVAL_EASE, delay: introDelay }}
                className="text-[15px] tracking-[0.18em] text-white/85 mb-3 uppercase font-semibold"
              >
                {hero.eyebrow_text}
              </motion.div>
            )}

            <h1 className="font-display text-[32px] md:text-[38px] leading-[1.12] text-white font-semibold pointer-events-auto">
              {hero.headline_parts?.length
                ? hero.headline_parts.map((part, i) => (
                    <span key={i} className="block overflow-hidden pb-1">
                      <motion.span
                        className="block"
                        initial={animate ? { y: "110%" } : false}
                        animate={animate ? { y: "0%" } : undefined}
                        transition={{
                          duration: 0.9,
                          ease: ARRIVAL_EASE,
                          delay: introDelay + 0.12 + i * 0.14,
                        }}
                      >
                        {part.text}
                      </motion.span>
                    </span>
                  ))
                : hero.headline}
            </h1>
          </div>
        </motion.div>
      </motion.div>

      {/* SLIDE CUES */}
      {images.length > 1 && (
        <div className="absolute z-30 bottom-[48px] right-6 md:right-[60px] hidden md:flex gap-[12px] items-center pointer-events-auto">
          {images.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={index}
                onClick={() => {
                  swiperRef.current?.slideToLoop(index);
                }}
                aria-label={`Go to slide ${index + 1}`}
                className="group py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
              >
                <div className="relative h-[2px] w-12 bg-white/20 overflow-hidden">
                  <div
                    ref={(el) => {
                      progressRefs.current[index] = el;
                    }}
                    className={cn(
                      "absolute top-0 left-0 h-full bg-white",
                      !isActive && "w-0 transition-none",
                    )}
                    style={{ width: isActive ? "0%" : "0%" }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ARRIVAL CURTAIN — the doors of the property, parting */}
      {curtainVisible && (
        <motion.div
          className="absolute inset-0 z-50 flex"
          aria-hidden="true"
          initial="closed"
          animate="open"
        >
          <motion.div
            className="flex-1 bg-surface-default flex items-center justify-end pr-10 md:pr-16 will-change-transform"
            variants={{ closed: { x: "0%" }, open: { x: "-100%" } }}
            transition={{ duration: 1.1, ease: ARRIVAL_EASE, delay: 0.35 }}
          >
            <motion.span
              className="font-display italic text-[22px] md:text-[30px] text-text-primary/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              Welcome
            </motion.span>
          </motion.div>
          <motion.div
            className="flex-1 bg-surface-default flex items-center pl-10 md:pl-16 will-change-transform"
            variants={{ closed: { x: "0%" }, open: { x: "100%" } }}
            transition={{ duration: 1.1, ease: ARRIVAL_EASE, delay: 0.35 }}
          >
            <motion.span
              className="font-display italic text-[22px] md:text-[30px] text-text-primary/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              home
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
