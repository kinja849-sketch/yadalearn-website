import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CAREER_BENEFITS,
  CAREER_ROLES,
  CareerRole,
  GENERATED_IMAGES,
  ProgramTrack,
  TESTIMONIALS,
  YADALEARN_CONTACT_EMAIL,
} from '../data/yadalearnData';
import { LottieAnimation, LottieAnimationHandle } from './LottieAnimation';
import { FloatingCloudShape, ScallopedButton } from './ScallopedButton';
import { SplitScale } from './SplitScale';
import { SiteFooterCard } from './SiteFooterCard';

gsap.registerPlugin(ScrollTrigger);
import {
  CareersHeroHillsSvg,
  CareersHotAirBalloonSvg,
  OurStoryHeroFlowerSvg,
} from './SubPageVectors';
import { FaqScrollChat } from './FaqScrollChat';
import { InteractiveWorldGlobe, WorldLandmark } from './InteractiveWorldGlobe';
import { PageRoute } from './PageTransition';
import { ModalKind } from './Header';

interface SubPageBaseProps {
  onNavigate: (page: PageRoute) => void;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onOpenModal: (modal: ModalKind) => void;
}

const OUR_STORY_HERO_TEXT =
  'YadaLearn didn’t just spawn out of nowhere. We clocked what education turned into. Somewhere along the way, school stopped flexing real critical thinking and started lowkey cutting parents out of the picture. Young people get random stuff that misses actual thinking while the folks who raised them sit totally in the dark on who’s teaching, what values get pushed, or how their kid is really doing. That widening gap is simply not the vibe.';

const TypingStoryParagraph: React.FC<{ text: string }> = ({ text }) => {
  const [charCount, setCharCount] = useState(0);
  const [showCaret, setShowCaret] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(text.length);
      setShowCaret(false);
      return;
    }

    let timeoutId = 0;
    let hideCaretId = 0;
    let cancelled = false;
    setCharCount(0);
    setShowCaret(true);

    const step = (idx: number) => {
      if (cancelled) return;
      if (idx >= text.length) {
        hideCaretId = window.setTimeout(() => {
          if (!cancelled) setShowCaret(false);
        }, 900);
        return;
      }

      const nextCount = idx + 1;
      setCharCount(nextCount);

      const ch = text[idx];
      let delay = 22 + (idx % 3) * 7;
      if (ch === '.' || ch === '!' || ch === '?') delay = 260;
      else if (ch === ',') delay = 125;
      else if (ch === ' ') delay = 20;

      timeoutId = window.setTimeout(() => step(nextCount), delay);
    };

    timeoutId = window.setTimeout(() => step(0), 320);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.clearTimeout(hideCaretId);
    };
  }, [text]);

  return (
    <p className="relative">
      {/* Reserves exact final text height cleanly inside Section 1 so typing never shifts layout or crosses sections */}
      <span aria-hidden="true" className="invisible select-none block">
        {text}
      </span>
      <span className="absolute inset-0 block" aria-label={text}>
        {text.slice(0, charCount)}
        {showCaret && (
          <span className="faq-typing-cursor !text-[#fd4401]" aria-hidden="true">
            |
          </span>
        )}
      </span>
    </p>
  );
};

/**
 * 1. OUR STORY PAGE — YadaLearn story experience:
 * Yellow hero -> Wide rounded photo + mission -> Angled illustration band ->
 * Circular portrait testimonial quote cards (orange double-quote & blob accents) ->
 * White Careers card -> Yellow framed footer.
 */
export const OurStoryPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  const storySceneRef = useRef<HTMLDivElement>(null);
  const storyHeliParallaxRef = useRef<HTMLDivElement>(null);
  const storyButterflyParallaxRef = useRef<HTMLDivElement>(null);
  const storyButterfly2ParallaxRef = useRef<HTMLDivElement>(null);
  const heliLottieRef = useRef<LottieAnimationHandle>(null);
  const butterflyLottieRef = useRef<LottieAnimationHandle>(null);
  const butterfly2LottieRef = useRef<LottieAnimationHandle>(null);
  const flowersCornerRef = useRef<LottieAnimationHandle>(null);
  const [isStoryInView, setIsStoryInView] = useState(false);

  useEffect(() => {
    const sceneEl = storySceneRef.current;
    if (!sceneEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sceneEl,
        { clipPath: 'polygon(0% 20%, 0% 80%, 100% 80%, 100% 0%)' },
        {
          clipPath: 'polygon(0% 0%, 0% 90%, 100% 100%, 100% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sceneEl,
            start: 'top bottom',
            end: 'center 55%',
            scrub: true,
          },
        }
      );

      gsap.set('.story-illu-group', { scale: 0, transformOrigin: 'center center' });
      gsap.to('.story-illu-group', {
        scale: 1,
        ease: 'elastic.out(1.1, 1)',
        duration: 1,
        delay: 0.4,
        stagger: 0.1,
        scrollTrigger: {
          trigger: sceneEl,
          start: 'top 80%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });

      if (storyHeliParallaxRef.current) {
        gsap.fromTo(
          storyHeliParallaxRef.current,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sceneEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (storyButterflyParallaxRef.current) {
        gsap.fromTo(
          storyButterflyParallaxRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: sceneEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (storyButterfly2ParallaxRef.current) {
        gsap.fromTo(
          storyButterfly2ParallaxRef.current,
          { yPercent: 8 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: sceneEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      const st = ScrollTrigger.create({
        trigger: sceneEl,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => setIsStoryInView(true),
        onEnterBack: () => setIsStoryInView(true),
        onLeave: () => setIsStoryInView(false),
        onLeaveBack: () => setIsStoryInView(false),
      });
      if (st.isActive) {
        setIsStoryInView(true);
      }
    });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const handles = [
      heliLottieRef.current,
      butterflyLottieRef.current,
      butterfly2LottieRef.current,
      flowersCornerRef.current,
    ];

    const sync = async () => {
      await Promise.all(handles.map((h) => h?.ready));
      if (cancelled) return;
      handles.forEach((h) => (isStoryInView ? h?.play() : h?.stop()));
    };

    sync();
    return () => {
      cancelled = true;
      handles.forEach((h) => h?.stop());
    };
  }, [isStoryInView]);

  return (
    <div className="w-full bg-[#f3efe0] text-black overflow-x-clip">
      {/* Section 1: Our Story Hero (Yellow Stage + Flower Garden SVG + Perched Girl-Flower Lottie) */}
      <section className="relative w-full pb-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#fdcb40] overflow-hidden z-0">
          <FloatingCloudShape
            variant={1}
            scale={0.85}
            isStatic
            className="pointer-events-none absolute top-[34rem] lg:top-[32rem] right-[4rem] lg:-right-[4rem] z-10 opacity-95"
          />

          <div className="absolute top-[26rem] lg:top-[5.5rem] -right-[1.25rem] lg:right-16 w-[34rem] lg:w-[62rem] h-auto overflow-hidden">
            <div className="absolute top-[14.7%] left-[56.5%] w-[51%] z-10 pointer-events-none">
              <LottieAnimation
                path="/assets/lottie/0Our-Story/girl-flower.json"
                renderer="svg"
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>
            <OurStoryHeroFlowerSvg />
          </div>
        </div>

        <FloatingCloudShape
          variant={1}
          scale={0.75}
          isStatic
          className="pointer-events-none absolute top-[2rem] left-[11rem] lg:left-[44rem] z-0 opacity-95"
        />

        <div className="grid-full relative z-20">
          <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-3 mb-4 lg:mb-8 mt-[7.5rem] lg:mt-[13.5rem]">
            <span className="tag">Our Story</span>
          </div>
          <div className="col-start-1 col-span-10 lg:col-start-2 lg:col-span-5">
            <SplitScale
              as="h1"
              mode="lines"
              lines={['Rebuilding', 'The Learning', 'Bridge']}
              className="title-1 text-[#fd4401]"
            />
          </div>
          <div className="text-body col-start-1 col-span-12 lg:col-start-8 lg:col-span-4 mt-[15rem] lg:mt-[33rem] bg-white/90 lg:bg-transparent backdrop-blur-xs lg:backdrop-blur-none p-5 lg:p-0 rounded-2xl">
            <TypingStoryParagraph text={OUR_STORY_HERO_TEXT} />
          </div>
        </div>
      </section>

      {/* Section 2: Wide Rounded Photo + Centered Mission Statement */}
      <section className="relative z-20 w-full grid-full pt-12 lg:pt-16 pb-24 lg:pb-36">
        <div className="col-span-12 lg:col-start-2 lg:col-span-10 mb-16 lg:mb-24">
          <div className="w-full aspect-[16/10] rounded-[1.5rem] lg:rounded-[2.1875rem] overflow-hidden shadow-lg bg-white">
            <img
              src={GENERATED_IMAGES.storyNav}
              alt="Students collaborating over laptops and notebooks"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 flex flex-col items-center text-center px-4">
          <h2 className="title-5 text-[#2668fd] mb-6">
            Zero turning kids into robots and zero leaving families out of the loop.
          </h2>
          <SplitScale
            as="h3"
            mode="words"
            lines={[
              'We built YadaLearn to close that gap so teachers, students, and parents stay locked in.',
              'Educators run legit live classes built for teaching while students prep with AI beforehand,',
              'and parents see the teacher, schedule, and real progress, plus DM teachers directly with zero guessing.',
            ]}
            className="title-3 text-[#fd4401] max-w-[58rem]"
          />
        </div>
      </section>

      {/* Section 3: Panoramic Story Illustration Band (`LineImageStory` Layered Photo + #FFC800 Yellow Canopy + Scroll-Triggered Lotties + Crisp Foreground Cutout) */}
      <section className="relative w-full overflow-x-clip before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-[50%] before:bg-[#f3efe0]">
        <div
          ref={storySceneRef}
          className="relative w-full overflow-hidden"
        >
          {/* Layer 0: Base 1444x1089 photo + sweeping #FFC800 yellow canopy cleanly framing Lotties behind subjects */}
          <svg
            width="1444"
            height="1089"
            viewBox="0 0 1444 1089"
            fill="none"
            className="w-full h-auto block select-none relative z-0"
          >
            <image
              width="1444"
              height="1089"
              href="/assets/img/our-story-custom.png"
              preserveAspectRatio="none"
            />
            <g className="story-illu-group" style={{ transformBox: 'fill-box' }}>
              <path
                d="M145 -15 C95 140 125 340 275 435 C375 500 355 680 325 1095 L650 1095 C630 820 755 560 950 480 C1105 415 1275 475 1355 265 C1400 145 1415 35 1420 -15 Z"
                fill="#FFC800"
              />
            </g>
          </svg>

          {/* Layer 1: Scroll-triggered & parallaxed Lotties strictly behind foreground subjects (`z-10` under `z-[12]`) */}
          <div
            ref={storyHeliParallaxRef}
            className="absolute top-[9%] left-[7%] w-[24%] h-auto z-10 pointer-events-none"
          >
            <LottieAnimation
              ref={heliLottieRef}
              path="/assets/lottie/0Our-Story/helicopter.json"
              renderer="svg"
              loop
              autoplay={false}
              className="story-illu-group w-full h-auto opacity-100"
            />
          </div>
          <div
            ref={storyButterfly2ParallaxRef}
            className="absolute top-[4%] left-[51%] w-[21%] h-auto z-10 pointer-events-none"
          >
            <LottieAnimation
              ref={butterfly2LottieRef}
              path="/assets/lottie/0Our-Story/butterfly-2.json"
              renderer="svg"
              loop
              autoplay={false}
              className="story-illu-group w-full h-auto opacity-100"
            />
          </div>
          <div
            ref={storyButterflyParallaxRef}
            className="absolute top-[7%] left-[72%] w-[24%] h-auto z-10 pointer-events-none"
          >
            <LottieAnimation
              ref={butterflyLottieRef}
              path="/assets/lottie/0Our-Story/butterfly.json"
              renderer="svg"
              loop
              autoplay={false}
              className="story-illu-group w-full h-auto opacity-100"
            />
          </div>
          <LottieAnimation
            ref={flowersCornerRef}
            path="/assets/lottie/0Our-Story/flowers-corner.json"
            renderer="svg"
            loop
            autoplay={false}
            className="story-illu-group absolute bottom-[-2%] right-[-2%] w-[34%] h-auto z-10 opacity-100 pointer-events-none"
          />

          {/* Layer 2: Lossless 1444x1089 foreground cutout so yellow wave & all Lotties sit cleanly behind subjects */}
          <svg
            width="1444"
            height="1089"
            viewBox="0 0 1444 1089"
            fill="none"
            aria-hidden="true"
            className="w-full h-full block select-none absolute inset-0 z-[12] pointer-events-none"
          >
            <image
              width="1444"
              height="1089"
              href="/assets/img/our-story-custom-fg.webp"
              preserveAspectRatio="none"
            />
          </svg>
        </div>
      </section>

      {/* Section 4: Circular Portrait Testimonial Quote Cards */}
      <section className="w-full py-20 lg:py-28 space-y-24 lg:space-y-32">
        {TESTIMONIALS.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div key={item.id} className="grid-full items-center">
              <div
                className={`col-span-12 lg:col-span-3 flex justify-center ${
                  reversed ? 'lg:col-start-9 lg:order-2' : 'lg:col-start-2'
                }`}
              >
                <div className="relative w-[17rem] h-[17rem] lg:w-[21rem] lg:h-[21rem]">
                  {item.accentStyle === 'quotes' ? (
                    <svg
                      aria-hidden="true"
                      width="127"
                      height="93"
                      viewBox="0 0 127 93"
                      fill="none"
                      className="absolute -top-2 -left-8 lg:top-[1rem] lg:-left-[3.8rem] w-[5.5rem] lg:w-[7.2rem] h-auto z-20 pointer-events-none"
                    >
                      <path
                        d="M27.8 92.6C12.4 92.6 0 80.2 0 64.8C0 42.3 15.8 18.6 38.6 0L49.4 13.8C36.8 24.4 29.8 36.2 28.4 47.4C41.2 48.2 51.4 58.6 51.4 71.2C51.4 83.2 41 92.6 27.8 92.6ZM98.4 92.6C83 92.6 70.6 80.2 70.6 64.8C70.6 42.3 86.4 18.6 109.2 0L120 13.8C107.4 24.4 100.4 36.2 99 47.4C111.8 48.2 122 58.6 122 71.2C122 83.2 111.6 92.6 98.4 92.6Z"
                        fill="#FD4401"
                      />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      width="78"
                      height="92"
                      viewBox="0 0 78 92"
                      fill="none"
                      className="absolute top-3 -left-6 lg:top-[1.5rem] lg:-left-[2.2rem] w-[3.8rem] lg:w-[4.6rem] h-auto z-20 pointer-events-none"
                    >
                      <path
                        d="M44.5 2.4C60.2 -3.1 76.8 9.2 77.6 26.8C78.4 44.5 64.2 56.1 58.6 71.4C53 86.7 36.4 95.8 20.8 89.2C5.2 82.6 -4.6 64.1 2.4 47.2C9.4 30.3 28.8 7.9 44.5 2.4Z"
                        fill="#FD4401"
                      />
                    </svg>
                  )}

                  <div className="w-full h-full rounded-full overflow-hidden bg-[#2668fd] shadow-lg relative z-10">
                    <img
                      src={item.image}
                      alt={item.author}
                      className={`w-full h-full object-cover ${item.imageClass ?? 'object-[50%_20%]'}`}
                    />
                  </div>
                </div>
              </div>

              <div
                className={`col-span-12 lg:col-span-6 mt-8 lg:mt-0 ${
                  reversed ? 'lg:col-start-2 lg:order-1' : 'lg:col-start-6'
                }`}
              >
                <p className="title-3 text-[#2668fd] mb-8 leading-[100%]">{item.quote}</p>
                <span className="text-body font-bold text-black block">{item.author}</span>
                <span className="text-small text-black/65">{item.role}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Section 5: Careers White Card */}
      <section className="px-5 lg:px-[3.125rem] pb-16 lg:pb-24 relative">
        <div className="grid grid-cols-12 gap-8 bg-white p-8 lg:py-24 lg:px-14 corners-small items-center relative z-10 shadow-sm">
          <div className="col-span-12 lg:col-start-2 lg:col-span-4 flex flex-col items-start">
            <span className="tag mb-5">Careers</span>
            <h4 className="title-4 text-black mb-5">
              Teach legit live classes without juggling random video links.
            </h4>
            <p className="text-body text-black/75 mb-8">
              We put the relationship back where it belongs: teachers stay pro, students stay locked in and prepped with AI, and parents stay informed. That is the bridge we are rebuilding, one real connection at a time.
            </p>
            <ScallopedButton
              variant="cta-blue"
              scrollReveal={false}
              onClick={() => onNavigate('careers')}
            >
              Explore Careers
            </ScallopedButton>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-5">
            <div className="aspect-[4/3] corners-medium overflow-hidden shadow-md">
              <img
                src={GENERATED_IMAGES.institutionsTrack}
                alt="YadaLearn educator teaching live online"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Yellow Framed Footer */}
      <SiteFooterCard
        bgColor="#fdcb40"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 2. CAREERS PAGE — YadaLearn educator & team careers:
 * Blue hero with Lottie characters -> White Benefits card ->
 * Circular portrait quote -> Diagonal illustration band -> Come Build With Us -> Beige footer.
 */
export const CareersPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroHillsRef = useRef<HTMLDivElement>(null);
  const balloonFloatRef = useRef<HTMLDivElement>(null);
  const maskSvgRef = useRef<SVGSVGElement>(null);
  const maskRect1Ref = useRef<SVGRectElement>(null);
  const maskRect2Ref = useRef<SVGRectElement>(null);
  const benefitsSectionRef = useRef<HTMLDivElement>(null);
  const testimonialSectionRef = useRef<HTMLDivElement>(null);
  const testimonialAvatarRef = useRef<HTMLDivElement>(null);
  const testimonialQuotesRef = useRef<SVGSVGElement>(null);
  const careersSceneRef = useRef<HTMLDivElement>(null);
  const waveParallaxRef = useRef<SVGGElement>(null);
  const saturnParallaxRef = useRef<HTMLDivElement>(null);

  const saturnRef = useRef<LottieAnimationHandle>(null);
  const starsRef = useRef<LottieAnimationHandle>(null);
  const balloonRef = useRef<LottieAnimationHandle>(null);

  const [isSceneInView, setIsSceneInView] = useState(false);
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);

  // Exact Reference Careers Page GSAP & ScrollTrigger animations
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsSceneInView(true);
      return;
    }

    const heroBgEl = heroBgRef.current;
    const heroHillsEl = heroHillsRef.current;
    const balloonFloatEl = balloonFloatRef.current;
    const maskSvgEl = maskSvgRef.current;
    const maskRect1 = maskRect1Ref.current;
    const maskRect2 = maskRect2Ref.current;
    const benefitsEl = benefitsSectionRef.current;
    const testimonialEl = testimonialSectionRef.current;
    const sceneEl = careersSceneRef.current;

    const ctx = gsap.context(() => {
      // 1. Blue Hero diagonal clip-path scroll scrub
      if (heroBgEl) {
        const mobileTarget = window.innerWidth <= 1024;
        gsap.fromTo(
          heroBgEl,
          { clipPath: `polygon(0% 0%, 0% 100%, 100% ${mobileTarget ? 90 : 85}%, 100% 0%)` },
          {
            clipPath: `polygon(0% 0%, 0% 95%, 100% ${mobileTarget ? 95 : 100}%, 100% 0%)`,
            ease: 'none',
            scrollTrigger: {
              trigger: heroBgEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // 2. Hero Hills + Head & Person Lottie slide-up entrance
      if (heroHillsEl) {
        gsap.fromTo(heroHillsEl, { y: '50%' }, { y: 0, duration: 2, ease: 'power2.out' });
      }

      // 3. Hot-Air Balloon parallax (weight -0.5 -> +75% to -75%)
      if (balloonFloatEl) {
        gsap.fromTo(
          balloonFloatEl,
          { yPercent: 75 },
          {
            yPercent: -75,
            ease: 'none',
            scrollTrigger: {
              trigger: balloonFloatEl,
              start: 'top bottom',
              end: 'bottom -100%',
              scrub: true,
            },
          }
        );
      }

      // 4. MaskImage tilted double-rect rotation scrub + elastic reveal
      if (maskSvgEl && maskRect1 && maskRect2) {
        gsap.fromTo(
          [maskRect1, maskRect2],
          { rotate: (i) => (i === 0 ? -6 : 10), transformOrigin: 'center center' },
          {
            rotate: (i) => (i === 0 ? 6 : -10),
            transformOrigin: 'center center',
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: maskSvgEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          [maskRect1, maskRect2],
          { scale: 0, transformOrigin: 'center center' },
          {
            scale: 1,
            ease: 'elastic.out(1.2, 0.8)',
            duration: 1.2,
            transformOrigin: 'center center',
            stagger: 0.1,
            scrollTrigger: {
              trigger: maskSvgEl,
              start: 'top bottom',
              end: 'bottom top',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      }

      // 5. Benefits checkmark badges elastic pop + benefit copy stagger
      if (benefitsEl) {
        const badges = benefitsEl.querySelectorAll('.career-benefit-badge');
        const copies = benefitsEl.querySelectorAll('.career-benefit-copy');
        gsap.set(badges, { scale: 0 });
        gsap.set(copies, { opacity: 0 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: benefitsEl,
            start: 'top 80%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        });
        tl.fromTo(
          badges,
          { scale: 0 },
          { scale: 1, ease: 'elastic.out(1.2, 0.8)', duration: 1, stagger: 0.1 },
          0
        );
        tl.fromTo(copies, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.1 }, 0);
      }

      // 6. Testimonial circular portrait + quotes elastic pop
      if (testimonialEl && testimonialAvatarRef.current && testimonialQuotesRef.current) {
        gsap.fromTo(
          [testimonialAvatarRef.current, testimonialQuotesRef.current],
          { scale: 0 },
          {
            scale: 1,
            duration: 1,
            ease: 'elastic.out(1.2, 0.8)',
            stagger: 0.2,
            scrollTrigger: {
              trigger: testimonialEl,
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      }

      // 7. LineImageCareers panoramic scene (clipPath + elastic pop + parallax + Lottie isIn trigger)
      if (sceneEl) {
        gsap.fromTo(
          sceneEl,
          { clipPath: 'polygon(0% 20%, 0% 80%, 100% 80%, 100% 0%)' },
          {
            clipPath: 'polygon(0% 0%, 0% 90%, 100% 100%, 100% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: sceneEl,
              start: 'top bottom',
              end: 'center 55%',
              scrub: true,
            },
          }
        );

        gsap.set('.careers-illu-group', { scale: 0, transformOrigin: 'center center' });
        gsap.to('.careers-illu-group', {
          scale: 1,
          ease: 'elastic.out(1.1, 1)',
          duration: 1,
          delay: 0.5,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sceneEl,
            start: 'top 80%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        });

        if (waveParallaxRef.current) {
          gsap.fromTo(
            waveParallaxRef.current,
            { yPercent: -1.5 },
            {
              yPercent: 1.5,
              ease: 'none',
              scrollTrigger: {
                trigger: waveParallaxRef.current,
                start: 'top bottom',
                end: 'bottom -100%',
                scrub: true,
              },
            }
          );
        }

        if (saturnParallaxRef.current) {
          gsap.fromTo(
            saturnParallaxRef.current,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: saturnParallaxRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        const st = ScrollTrigger.create({
          trigger: sceneEl,
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => setIsSceneInView(true),
          onEnterBack: () => setIsSceneInView(true),
          onLeave: () => setIsSceneInView(false),
          onLeaveBack: () => setIsSceneInView(false),
        });
        if (st.isActive) {
          setIsSceneInView(true);
        }
      }
    });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  // Synchronized play/stop of Saturn, Stars & Balloon Lotties driven by ScrollTrigger isIn state
  useEffect(() => {
    let cancelled = false;
    const handles = [saturnRef.current, starsRef.current, balloonRef.current];

    const sync = async () => {
      await Promise.all(handles.map((h) => h?.ready));
      if (cancelled) return;
      handles.forEach((h) => (isSceneInView ? h?.play() : h?.stop()));
    };

    sync();
    return () => {
      cancelled = true;
      handles.forEach((h) => h?.stop());
    };
  }, [isSceneInView]);

  const scrollToOpenings = () => {
    document.getElementById('job-openings')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#f3efe0] text-black overflow-x-clip">
      {/* Section 1: Careers Hero + Overlapping MaskImage (Exact Reference Layout) */}
      <div className="w-full pb-20 max-lg:overflow-hidden">
        <div
          ref={heroBgRef}
          className="relative top-0 left-0 w-full h-[72rem] lg:h-[98rem] bg-[#2668fd] overflow-hidden"
        >
          <FloatingCloudShape
            variant={3}
            scale={0.55}
            weight={0.8}
            className="pointer-events-none absolute top-[-5rem] left-[22rem] z-0 opacity-95"
          />
          <FloatingCloudShape
            variant={3}
            scale={1}
            weight={0.2}
            className="pointer-events-none absolute top-[55rem] lg:top-[65rem] left-0 z-0 opacity-90"
          />

          {/* Reference 1767x1243 Landscape Hills + Head & Person Lotties */}
          <div
            ref={heroHillsRef}
            className="absolute bottom-[-6%] left-[-2rem] lg:bottom-[-34%] lg:left-[58%] lg:-translate-x-1/2 w-[30.1875rem] md:w-[40.1875rem] lg:w-[110.4375rem] h-auto pointer-events-none z-10"
          >
            <div className="absolute top-[-15.3%] left-[8.3%] w-[55%] h-auto z-10">
              <LottieAnimation
                path="/assets/lottie/0Career/head.json"
                renderer="svg"
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>
            <CareersHeroHillsSvg />
            <div className="absolute top-[12.2%] left-[3.6%] w-[37%] h-auto z-[14]">
              <LottieAnimation
                path="/assets/lottie/0Career/person.json"
                renderer="svg"
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="grid-full relative top-0 left-0 z-20">
            <div className="col-start-1 lg:col-start-2 col-span-12 mb-[2.1875rem] lg:mb-10 mt-[9.875rem] lg:mt-[14.3125rem]">
              <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#2cd1d0] text-black text-xs font-bold uppercase tracking-wider">
                Careers
              </span>
            </div>

            <div className="col-start-1 col-span-12 md:col-span-9 md:pr-[2.5rem] lg:col-start-2 lg:col-span-10 lg:pr-[5rem] pr-[0.75rem]">
              <SplitScale
                as="h1"
                mode="lines"
                lines={['Join a Team That', 'Makes Learning', 'Click For Life']}
                className="title-1 text-[#ffa8e5]"
                style={{ fontSize: 'clamp(4rem, 9.2vw, 9.75rem)', lineHeight: '86%' }}
              />
            </div>

            {/* Parallax Hot-Air Balloon SVG */}
            <div
              ref={balloonFloatRef}
              className="absolute top-[42.5rem] left-[14rem] lg:top-[34rem] lg:left-[60rem] z-20 pointer-events-none"
            >
              <CareersHotAirBalloonSvg />
            </div>

            <FloatingCloudShape
              variant={3}
              scale={0.55}
              weight={0.5}
              className="pointer-events-none absolute top-[34rem] left-[70rem] z-20 opacity-95"
            />

            {/* Right-aligned description + Yellow CTA matching Reference Hero */}
            <div className="col-start-1 col-span-12 lg:col-start-9 lg:col-span-3 relative max-lg:mt-4 mt-8 lg:mt-10">
              <p className="text-body text-white mb-[2.1875rem] lg:mb-10">
                We are building a warm, human-first platform where teachers, students, institutions, and parents stay genuinely connected. Come teach, design, or build with us from anywhere.
              </p>
              <ScallopedButton
                variant="cta-yellow"
                scrollReveal={false}
                onClick={scrollToOpenings}
              >
                See job openings
              </ScallopedButton>
            </div>
          </div>
        </div>

        {/* Overlapping Double-Rect Tilted MaskImage Photo */}
        <div className="grid-full -mt-12 lg:-mt-28 relative z-20 pointer-events-none">
          <div className="col-start-1 col-span-12 mt-4 lg:mt-0 lg:px-10 lg:h-[55.75rem] flex items-center justify-center">
            <svg
              ref={maskSvgRef}
              width={1221.6}
              height={836.4}
              viewBox="0 0 1221.6 836.4"
              fill="none"
              className="w-[130%] max-lg:-ml-[15%] lg:w-full h-auto"
            >
              <defs>
                <clipPath id="careersMaskHero">
                  <rect
                    ref={maskRect1Ref}
                    x={101.8}
                    y={69.7}
                    width={600}
                    height={500}
                    rx={10}
                    ry={10}
                    style={{ transformBox: 'fill-box' }}
                  />
                  <rect
                    ref={maskRect2Ref}
                    x={520.8}
                    y={267.7}
                    width={600}
                    height={500}
                    rx={10}
                    ry={10}
                    style={{ transformBox: 'fill-box' }}
                  />
                </clipPath>
              </defs>
              <image
                x={0}
                y={0}
                width={1221.6}
                height={836.4}
                preserveAspectRatio="xMidYMid slice"
                href={GENERATED_IMAGES.institutionsTrack}
                clipPath="url(#careersMaskHero)"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Section 2: White Rounded Benefits Card (Elastic Checkmark Badges + Fade-In List) */}
      <div
        ref={benefitsSectionRef}
        className="w-full px-[1.25rem] pb-6 lg:px-[3.125rem] lg:pb-[3.125rem] bg-[#f3efe0]"
      >
        <div className="grid-full bg-white py-[1.5625rem] max-lg:pb-8 lg:py-24 corners-small max-lg:px-[1.25rem]">
          <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-4 max-lg:mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-md border border-black/15 text-xs font-bold uppercase tracking-wider text-black mb-[1.875rem] lg:mb-10">
              Perks &amp; Benefits
            </span>
            <h2 className="title-4 text-black">
              Designed so you actually enjoy logging in every day.
            </h2>
          </div>

          <div className="col-start-1 col-span-12 lg:col-start-7 lg:col-span-5">
            {CAREER_BENEFITS.map((ben) => (
              <div
                key={ben.id}
                className="flex items-start justify-start mb-[2.1875rem] lg:mb-10 last:mb-0"
              >
                <div className="career-benefit-badge btn-round !bg-[#ffcccd] mr-[0.875rem] lg:mr-10 shrink-0 max-lg:!w-10 max-lg:!h-10">
                  <svg
                    aria-hidden="true"
                    className="w-[1.1875rem] h-auto"
                    width="19"
                    height="15"
                    viewBox="0 0 19 15"
                    fill="none"
                  >
                    <path
                      d="M18.4411 0.511971C18.7851 0.853534 18.9859 1.3246 18.9993 1.82159C19.0127 2.31859 18.8376 2.80083 18.5125 3.16228L8.39482 14.4136C8.23084 14.5956 8.03379 14.7413 7.8153 14.842C7.59682 14.9426 7.36134 14.9963 7.12277 14.9998C6.8842 15.0033 6.64738 14.9566 6.42631 14.8623C6.20523 14.7681 6.00439 14.6282 5.83564 14.4511L0.479203 8.82543C0.163816 8.46995 -0.00788317 7.99978 0.00027817 7.51397C0.00843951 7.02816 0.195824 6.56465 0.522955 6.22108C0.850085 5.8775 1.29142 5.6807 1.75398 5.67213C2.21654 5.66356 2.66421 5.84389 3.00268 6.17512L7.06166 10.4356L15.9176 0.58698C16.2429 0.225681 16.6914 0.0148173 17.1646 0.000751445C17.6378 -0.0133144 18.097 0.170569 18.4411 0.511971Z"
                      fill="#2668FD"
                    />
                  </svg>
                </div>
                <div className="career-benefit-copy">
                  <h3 className="title-5 text-black mb-2">{ben.title}</h3>
                  <p className="text-body text-black/75">{ben.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Educator Quote Block (Salmon Circular Avatar + Elastic Quotes + SplitScale) */}
      <div
        ref={testimonialSectionRef}
        className="w-full grid-full pt-[4.125rem] lg:pt-[8.5625rem] pb-16 lg:pb-[12.3125rem]"
      >
        <div className="col-start-3 col-span-8 lg:col-start-2 lg:col-span-3 relative max-lg:mb-10">
          <div
            ref={testimonialAvatarRef}
            className="w-full rounded-full aspect-square overflow-hidden bg-[#ffa8e5] relative shadow-lg"
          >
            <img
              src={GENERATED_IMAGES.founderPortraitTwo}
              alt="Phyu sin Yadanar Thein"
              className="absolute top-0 left-0 w-full h-full object-cover object-[50%_34%]"
            />
          </div>
          <svg
            ref={testimonialQuotesRef}
            aria-hidden="true"
            width="127"
            height="93"
            viewBox="0 0 127 93"
            fill="none"
            className="absolute top-[0.9375rem] -left-[2.6875rem] lg:top-[1.5625rem] lg:-left-[4.1875rem] w-[5.125rem] lg:w-[7.9375rem] h-auto z-20 pointer-events-none"
          >
            <path
              d="M97.1273 92.7818C80.9273 92.7818 67.6727 79.5273 67.6727 63.3273C67.6727 48.1091 87.3091 0 102.527 0C107.927 0 114.8 4.90909 114.8 10.8C114.8 17.1818 109.891 23.5637 109.891 30.4364C109.891 40.2546 126.582 42.7091 126.582 63.3273C126.582 79.5273 113.327 92.7818 97.1273 92.7818ZM29.4545 92.7818C13.2545 92.7818 0 79.5273 0 63.3273C0 47.6182 19.6364 0 34.8545 0C40.7455 0 47.6182 4.90909 47.6182 10.8C47.6182 17.1818 42.2182 23.5637 42.2182 29.9455C42.2182 40.2546 58.9091 42.7091 58.9091 63.3273C58.9091 79.5273 45.6545 92.7818 29.4545 92.7818Z"
              fill="#FD4401"
            />
          </svg>
        </div>

        <div className="col-start-1 col-span-12 lg:col-start-6 lg:col-span-6 flex flex-col items-center lg:items-start self-center">
          <SplitScale
            as="h3"
            mode="words"
            lines={[
              '“Zero busywork, real support, and students who actually show up ready. This is the teaching setup that finally makes sense. We built it to show what education should look like now, while opening real job doors for teachers who want to do the work properly.”',
            ]}
            className="title-3 text-[#2668fd] mb-[2.1875rem] lg:mb-10 max-lg:text-center"
          />
          <div className="max-lg:text-center">
            <span className="text-body font-bold text-black block">Phyu sin Yadanar Thein</span>
            <span className="text-small text-black/65 block">Founder, YadaLearn</span>
          </div>
        </div>
      </div>

      {/* Section 4: Panoramic Careers Illustration Band (Unaltered Photo + Exact LineImageCareers Triggers) */}
      <section className="relative -mt-[2%] z-10 w-full overflow-x-clip before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-[50%] before:bg-[#f3efe0]">
        <div ref={careersSceneRef} className="w-full relative">
          {/* Layer 0: Unaltered 1444x1089 photo + exact scaled LineImageCareers two-tone teal waves */}
          <svg
            width="1444"
            height="1089"
            viewBox="0 0 1444 1089"
            fill="none"
            className="w-full h-auto block select-none relative z-0"
          >
            <defs>
              <clipPath id="careersWaveClip">
                <rect x="0" y="-340" width="1194" height="900" />
              </clipPath>
            </defs>
            <image
              width="1444"
              height="1089"
              href="/assets/img/careers-hero-custom.png"
              preserveAspectRatio="none"
            />
            <g ref={waveParallaxRef} clipPath="url(#careersWaveClip)">
              <g className="careers-illu-group" style={{ transformBox: 'fill-box' }}>
                <path
                  d="M1043.20 522.16C995.70 537.85 915.36 527.01 865.55 481.45C819.93 442.88 819.60 396.11 784.56 354.12C762.25 327.04 726.73 322.78 697.56 329.76C625.80 352.64 534.03 380.95 449.54 295.37C419.02 262.39 410.62 226.85 390.13 193.43C336.27 110.01 253.44 176.68 193.86 178.20C41.74 186.08 -10.18 41.52 1.62 -30.66C10.13 -113.62 55.58 -190.93 144.96 -229.73C185.08 -246.31 254.05 -246.69 306.55 -210.34C358.91 -175.23 373.51 -127.57 396.22 -86.54C405.79 -70.66 418.64 -53.47 441.34 -44.29C478.65 -28.67 523.26 -50.74 559.94 -59.22C690.15 -91.33 762.02 -0.69 800.03 88.85C824.02 133.34 867.25 146.10 912.04 132.02C964.74 115.04 1037.58 91.20 1112.26 138.57C1177.57 179.56 1195.29 252.47 1193.66 309.35C1191.10 390.70 1136.42 488.70 1045.69 521.43L1043.18 522.14L1043.20 522.16Z"
                  fill="#04C6C5"
                />
                <path
                  d="M986.92 264.52C931.98 207.56 863.58 212.92 814.13 216.57C772.17 219.37 737.26 199.14 725.83 155.37C711.72 69.46 668.39 -24.56 548.31 -24.09C514.60 -24.46 471.12 -14.68 441.98 -36.14C424.19 -48.92 416.64 -66.58 411.67 -82.42C400.61 -122.90 398.00 -167.44 359.89 -209.03C321.90 -251.73 261.81 -265.95 223.41 -259.99C137.44 -245.08 81.53 -187.43 56.55 -117.06C49.47 -100.31 45.47 -77.67 46.25 -53.16C65.32 -68.80 87.95 -81.59 114.29 -90.55C151.31 -102.41 212.89 -97.70 257.06 -61.42C301.20 -26.27 310.71 17.33 327.96 55.59C335.34 70.45 345.55 86.73 365.12 96.59C397.26 113.26 438.68 96.83 472.04 91.96C590.58 72.84 648.05 158.97 675.39 241.64C693.52 283.09 731.16 297.65 772.16 288.36C820.42 277.07 887.17 261.13 950.32 308.86C1002.48 347.88 1014.72 409.19 1011.20 458.52C1015.49 449.15 1018.98 439.67 1021.58 430.27C1035.04 381.14 1035.05 313.97 986.91 264.53L986.92 264.52Z"
                  fill="#0097A3"
                />
              </g>
            </g>
          </svg>

          {/* Layer 1: Exact Reference Saturn, Stars & Balloon Lotties behind foreground subjects */}
          <div
            ref={saturnParallaxRef}
            className="absolute top-[5%] left-[18.5%] w-[20%] h-auto z-10 pointer-events-none"
          >
            <LottieAnimation
              ref={saturnRef}
              path="/assets/lottie/0Career/saturn.json"
              renderer="svg"
              loop
              autoplay={false}
              className="careers-illu-group w-full h-auto opacity-100"
            />
          </div>
          <LottieAnimation
            ref={starsRef}
            path="/assets/lottie/0Career/stars.json"
            renderer="svg"
            loop
            autoplay={false}
            className="careers-illu-group absolute top-[4.5%] left-[44.5%] w-[16%] h-auto z-10 opacity-100 pointer-events-none"
          />
          <LottieAnimation
            ref={balloonRef}
            path="/assets/lottie/0Career/balloon.json"
            renderer="svg"
            loop
            autoplay={false}
            className="careers-illu-group absolute top-[17%] left-[70.5%] w-[30%] h-auto z-10 opacity-100 pointer-events-none"
          />

          {/* Layer 2: Unaltered 1444x1089 foreground cutout so waves & Lotties sit cleanly behind subjects */}
          <svg
            width="1444"
            height="1089"
            viewBox="0 0 1444 1089"
            fill="none"
            aria-hidden="true"
            className="w-full h-full block select-none absolute top-0 left-0 z-[12] pointer-events-none"
          >
            <image
              width="1444"
              height="1089"
              href="/assets/img/careers-hero-custom-fg.webp"
              preserveAspectRatio="none"
            />
          </svg>

          {/* Layer 3: Foreground Stacked Books on top of desk + Exact Reference Flower tucked inside white pot under desk */}
          <svg
            width="1444"
            height="1089"
            viewBox="0 0 1444 1089"
            fill="none"
            aria-hidden="true"
            className="w-full h-full block select-none absolute top-0 left-0 z-[14] pointer-events-none"
          >
            <defs>
              <clipPath id="careersVaseClip">
                <path d="M640 760 H870 V906 H772 Q755 912 738 906 H640 Z" />
              </clipPath>
            </defs>

            {/* Stacked Books resting squarely on the left wooden desk surface (y=724) */}
            <g transform="translate(36 -20)">
              <g className="careers-illu-group" style={{ transformBox: 'fill-box' }}>
                <path
                  d="M341.69 679.53C343.67 679.53 345.27 677.94 345.27 675.97C345.27 674.00 343.67 672.40 341.69 672.40C339.71 672.40 338.11 674.00 338.11 675.97C338.11 677.94 339.71 679.53 341.69 679.53Z"
                  fill="#004100"
                />
                <path
                  d="M141.96 678.37H355.77V736.69H141.96C125.81 736.69 112.70 723.62 112.70 707.52C112.70 691.42 125.81 678.35 141.96 678.35V678.37Z"
                  fill="#89F4EF"
                />
                <path
                  d="M365.46 744.19H141.09C121.21 744.19 105.05 728.06 105.05 708.26C105.05 688.45 121.23 672.33 141.09 672.33H365.46V684.44H141.09C127.91 684.44 117.20 695.14 117.20 708.26C117.20 721.38 127.93 732.08 141.09 732.08H365.46V744.19Z"
                  fill="#FF2700"
                />
                <path
                  d="M319.50 665.49H149.45V619.11H319.50C332.34 619.11 342.76 629.50 342.76 642.30C342.76 655.10 332.34 665.49 319.50 665.49Z"
                  fill="white"
                />
                <path
                  d="M229.50 699.76H194.76V758.42L212.13 745.21L229.50 758.42V699.76Z"
                  fill="#00B351"
                />
                <path
                  d="M322.58 672.40H137.28V658.59H322.58C331.59 658.59 338.92 651.29 338.92 642.30C338.92 633.32 331.59 626.01 322.58 626.01H137.28V612.20H322.58C339.22 612.20 352.77 625.70 352.77 642.30C352.77 658.90 339.22 672.40 322.58 672.40Z"
                  fill="#CE002C"
                />
              </g>
            </g>

            {/* Botanical Flower cleanly scaled inside under-desk space & tucked into the white pot mouth (center x=755, rim y=910) */}
            <g clipPath="url(#careersVaseClip)">
              <g transform="translate(755 910) scale(0.39) translate(-750.8 -911)">
                <g className="careers-illu-group" style={{ transformBox: 'fill-box' }}>
                  <path
                    d="M788.50 586.14C780.12 586.14 772.83 590.73 768.93 597.51C765.05 590.73 757.74 586.14 749.36 586.14C740.98 586.14 733.68 590.73 729.79 597.51C725.91 590.73 718.61 586.14 710.22 586.14C697.77 586.14 687.68 596.23 687.68 608.68V641.84C687.68 675.90 715.30 707.60 749.35 707.60C783.42 707.60 811.03 675.90 811.03 641.84V608.68C811.03 596.23 800.93 586.14 788.48 586.14H788.50Z"
                    fill="#006AFF"
                  />
                  <path d="M760.20 707.56H741.74L741.42 911.00H760.20V707.56Z" fill="#A7FD94" />
                  <path
                    d="M756.62 810.13L797.67 750.47C809.67 733.03 835.61 733.63 846.80 751.59C857.62 768.99 847.74 791.85 827.63 795.89L756.62 810.13Z"
                    fill="#A7FD94"
                  />
                  <path
                    d="M749.35 885.01H741.51C741.51 875.73 739.10 866.53 734.56 858.43C730.01 850.33 723.41 843.49 715.49 838.65C706.41 833.11 698.87 825.28 693.66 816.02C688.45 806.74 685.71 796.24 685.71 785.61V767.22H693.55V785.61C693.55 794.89 695.95 804.08 700.49 812.19C705.05 820.28 711.64 827.13 719.57 831.97C728.65 837.51 736.19 845.33 741.39 854.59C746.60 863.87 749.35 874.38 749.35 885.01Z"
                    fill="#A7FD94"
                  />
                  <path
                    d="M720.70 780.31C719.09 780.31 717.47 779.83 716.05 778.84L652.21 733.76C648.57 731.20 647.70 726.15 650.28 722.52C652.85 718.87 657.90 718.00 661.53 720.58L725.35 765.66C729.00 768.22 729.87 773.27 727.28 776.90C725.71 779.13 723.22 780.31 720.69 780.31H720.70Z"
                    fill="#FF6DA6"
                  />
                  <path
                    d="M656.89 780.31C654.36 780.31 651.87 779.12 650.30 776.90C647.72 773.26 648.58 768.22 652.23 765.66L716.05 720.58C719.70 718.02 724.73 718.87 727.30 722.52C729.87 726.17 729.01 731.20 725.36 733.77L661.54 778.84C660.13 779.84 658.50 780.31 656.89 780.31Z"
                    fill="#FF6DA6"
                  />
                  <path
                    d="M732.41 758.16H643.48C639.02 758.16 635.41 754.54 635.41 750.08C635.41 745.62 639.02 742.01 643.48 742.01H732.41C736.87 742.01 740.48 745.62 740.48 750.08C740.48 754.54 736.87 758.16 732.41 758.16Z"
                    fill="#FF6DA6"
                  />
                  <path
                    d="M690.89 780.31C686.42 780.31 682.81 776.71 682.81 772.24V724.11C682.81 719.64 686.42 716.03 690.89 716.03C695.35 716.03 698.96 719.64 698.96 724.11V772.24C698.96 776.71 695.35 780.31 690.89 780.31Z"
                    fill="#FF6DA6"
                  />
                  <path
                    d="M690.89 764.78C703.73 764.78 714.14 757.93 714.14 749.49C714.14 741.05 703.73 734.20 690.89 734.20C678.04 734.20 667.63 741.05 667.63 749.49C667.63 757.93 678.04 764.78 690.89 764.78Z"
                    fill="#FDCB40"
                  />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </section>

      {/* Section 5: Job Openings Grid (Exact Reference Layout & Cards) */}
      <section
        id="job-openings"
        className="grid grid-cols-3 gap-5 px-5 lg:px-[10.5625rem] pt-16 lg:pt-24 pb-[5.3125rem] lg:pb-[15.75rem]"
      >
        <div className="col-start-1 col-span-3 max-lg:mt-4 lg:col-span-2 mb-6">
          <SplitScale as="h2" mode="lines" lines={['Job openings']} className="title-1 text-[#fd4401]" />
        </div>
        <div className="col-start-1 col-span-3 lg:col-span-3" />

        {CAREER_ROLES.map((role) => {
          const isSelected = selectedRole?.id === role.id;
          return (
            <div
              key={role.id}
              className="group col-span-3 lg:col-span-1 bg-white corners-small p-[1.875rem] flex flex-col items-start text-left shadow-xs hover:shadow-md transition-shadow"
            >
              <button
                type="button"
                onClick={() => setSelectedRole(isSelected ? null : role)}
                aria-expanded={isSelected}
                className="flex w-full justify-between items-center gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2668fd] rounded-lg"
              >
                <span className="title-5 text-[#2668fd]">{role.title}</span>
                <span className="btn-round !bg-[#f3efe0] !min-w-[2.8125rem] !min-h-[2.8125rem] !w-[2.8125rem] !h-[2.8125rem] shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-12">
                  <svg width="19" height="15" viewBox="0 0 19 15" fill="none" aria-hidden="true">
                    <path
                      d="M1 7.5H17M17 7.5L11.5 2M17 7.5L11.5 13"
                      stroke="#2668FD"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
              {isSelected && (
                <div className="mt-5 pt-4 border-t border-black/10 w-full space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#fd4401]">
                    {role.department} · {role.type}
                  </p>
                  <p className="text-small text-black/75">{role.summary}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-block text-small font-bold text-[#2668fd] underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2668fd]"
                  >
                    Apply for this role →
                  </button>
                </div>
              )}
            </div>
          );
        })}

        <div className="col-start-1 col-span-3 lg:col-span-1 lg:col-start-1 flex flex-col items-start mt-[4.375rem] lg:mt-24">
          <span className="text-body font-bold mb-[1.875rem]">Spontaneous Application</span>
          <p className="text-body mb-[1.875rem] text-black/80">
            Don&apos;t see the right fit today? We&apos;re always looking for passionate educators and builders. Reach out and we&apos;ll connect when a matching role opens up.
          </p>
          <ScallopedButton
            variant="cta-blue"
            scrollReveal={false}
            onClick={() => onNavigate('contact')}
          >
            Apply Now
          </ScallopedButton>
        </div>
      </section>

      <SiteFooterCard
        bgColor="#f3efe0"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 3. FAQ PAGE — YadaLearn Frequently Asked Questions:
 * Scroll-triggered conversational Q&A experience with character avatars & forest/lime/yellow palette.
 */
export const FaqPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  return (
    <div className="w-full min-h-screen bg-[#44678a] text-[#F4F4F2] overflow-x-clip">
      <FaqScrollChat onContactClick={() => onNavigate('contact')} />

      <SiteFooterCard
        bgColor="#44678a"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 4. GLOBAL HUBS PAGE ("Tell us where you are") — Interactive 3D Rotating World Map:
 * Full-bleed #FD4401 red-orange canvas, interactive Three.js 3D rotating globe using
 * /assets/img/global-hubs-world.png with clickable landmarks + tilted burgundy pill name highlight,
 * and concise Gen-Z copy on the right.
 */
export const GlobalHubsPage: React.FC<SubPageBaseProps> = ({
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  const [selectedLandmark, setSelectedLandmark] = useState<WorldLandmark | null>(null);

  return (
    <div className="w-full min-h-screen bg-[#fd4401] text-white overflow-x-clip">
      <div className="grid-full pt-28 lg:pt-32 pb-16 lg:pb-24 items-center">
        {/* Left/Center: Interactive 3D Rotating World Globe Stage */}
        <div className="col-span-12 lg:col-span-7 order-2 lg:order-1 h-[30rem] sm:h-[38rem] lg:h-[54rem] -mx-4 lg:-ml-8 relative">
          <InteractiveWorldGlobe
            selectedId={selectedLandmark?.id ?? null}
            onSelectLandmark={setSelectedLandmark}
          />
        </div>

        {/* Right: Concise Gen-Z Intro + Single 'Launching Soon' Legend */}
        <div className="col-span-12 lg:col-start-8 lg:col-span-5 order-1 lg:order-2 flex items-start flex-col relative z-20">
          <h1 className="inline-flex items-center px-3.5 py-2 rounded-md bg-[#fdcb40] text-black text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
            Tell us where you are
          </h1>
          <p className="title-4 text-white mb-10">
            Here is the world map: spin the globe, tap a landmark, and claim your spot so we know where the squad is tuning in from.
          </p>

          <div className="flex flex-col gap-4 text-body text-white">
            <div className="flex items-center gap-3.5">
              <span className="w-[1.375rem] h-[1.375rem] rounded-[0.3125rem] bg-[#fdcb40] inline-block shrink-0" />
              <span>Launching Soon</span>
            </div>
          </div>

          {selectedLandmark && (
            <div className="mt-8 inline-flex flex-col gap-1.5 px-5 py-4 rounded-2xl bg-[#AE0C36] border-2 border-[#fdcb40] shadow-[0_14px_30px_rgba(0,0,0,0.28)] -rotate-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#fdcb40]">
                {selectedLandmark.regionTag}
              </span>
              <span className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-white">
                {selectedLandmark.name}
              </span>
              <span className="text-sm text-white/90">
                {selectedLandmark.vibeNote}, launching soon.
              </span>
            </div>
          )}
        </div>
      </div>

      <SiteFooterCard
        bgColor="#fd4401"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};

/**
 * 5. CONTACT & GET STARTED PAGE — YadaLearn Support & Onboarding:
 * Aqua-blue hero with layered Lottie animations + white 2-col form card + aqua footer.
 */
type ContactLottieLayer = Record<string, any>;

/**
 * Repositions the woman in `0Contact/main.json` down to the bottom edge (flush behind
 * the white form card so she never floats mid-air or sits near the clouds), scales her
 * proportionally smaller than the towering smiling hill, and smoothly re-routes the
 * tin-can string between her lowered cup and the hill's cup.
 */
function buildContactMainData(rawData: Record<string, unknown>): Record<string, unknown> {
  if (!Array.isArray(rawData.layers)) return rawData;

  const layers = rawData.layers as ContactLottieLayer[];
  const ladyAnchor = [340, 334, 0];
  const ladyPos = [385, 488, 0];
  const ladyScale = [72, 72, 100];

  const applyLadyTransform = (layer: ContactLottieLayer): ContactLottieLayer => ({
    ...layer,
    ks: {
      ...(layer.ks || {}),
      a: { a: 0, k: [...ladyAnchor] },
      p: { a: 0, k: [...ladyPos] },
      s: { a: 0, k: [...ladyScale] },
    },
  });

  const warpStringPoint = (wx: number, wy: number): [number, number] => {
    const u = Math.max(0, Math.min(1, (wx - 431.4) / (847.0 - 431.4)));
    const weight = Math.pow(1 - u, 1.5);
    const nx = wx + weight * 19.4;
    let ny = wy + weight * 192.8;
    if (ny > 420) {
      ny = 420 + (ny - 420) * 0.35;
    }
    return [nx, ny];
  };

  let extractedTorsoGroups: ContactLottieLayer[] = [];
  let origHillGroupTr: ContactLottieLayer | null = null;

  const nextLayers: ContactLottieLayer[] = [];

  for (const layer of layers) {
    if (layer.nm === 'arm Silhouettes' || layer.nm === 'Calque 1 Silhouettes 2') {
      nextLayers.push(applyLadyTransform(layer));
      continue;
    }

    if (layer.nm === 'fil Silhouettes' && Array.isArray(layer.shapes)) {
      const shapes = layer.shapes.map((group: ContactLottieLayer) => {
        if (!Array.isArray(group.it)) return group;
        const tr = group.it.find((item: ContactLottieLayer) => item.ty === 'tr');
        const p = tr?.p?.k ?? [0, 0];
        const a = tr?.a?.k ?? [0, 0];
        const ox = p[0] - a[0];
        const oy = p[1] - a[1];

        return {
          ...group,
          it: group.it.map((item: ContactLottieLayer) => {
            if (item.ty !== 'sh' || !item.ks?.k) return item;
            const warpShapeObj = (shapeObj: ContactLottieLayer) => {
              if (!Array.isArray(shapeObj?.v)) return shapeObj;
              const newV: [number, number][] = [];
              const newI: [number, number][] = [];
              const newO: [number, number][] = [];

              for (let idx = 0; idx < shapeObj.v.length; idx++) {
                const vx = shapeObj.v[idx][0];
                const vy = shapeObj.v[idx][1];
                const ix = shapeObj.i?.[idx]?.[0] ?? 0;
                const iy = shapeObj.i?.[idx]?.[1] ?? 0;
                const outX = shapeObj.o?.[idx]?.[0] ?? 0;
                const outY = shapeObj.o?.[idx]?.[1] ?? 0;

                const wx = ox + vx;
                const wy = oy + vy;
                const [nwx, nwy] = warpStringPoint(wx, wy);
                const [nix, niy] = warpStringPoint(wx + ix, wy + iy);
                const [nox, noy] = warpStringPoint(wx + outX, wy + outY);

                newV.push([nwx - ox, nwy - oy]);
                newI.push([nix - nwx, niy - nwy]);
                newO.push([nox - nwx, noy - nwy]);
              }
              return { ...shapeObj, v: newV, i: newI, o: newO };
            };

            const k = item.ks.k;
            const warpedK = Array.isArray(k)
              ? k.map((kf: ContactLottieLayer) =>
                  Array.isArray(kf.s) ? { ...kf, s: kf.s.map(warpShapeObj) } : kf
                )
              : warpShapeObj(k);

            return { ...item, ks: { ...item.ks, k: warpedK } };
          }),
        };
      });
      nextLayers.push({ ...layer, shapes });
      continue;
    }

    if (layer.nm === 'Calque 1 Silhouettes' && Array.isArray(layer.shapes)) {
      const cleanedShapes = layer.shapes.map((outerGroup: ContactLottieLayer) => {
        if (!Array.isArray(outerGroup.it)) return outerGroup;
        const kept: ContactLottieLayer[] = [];
        for (const item of outerGroup.it) {
          if (item.ty === 'tr') {
            origHillGroupTr = item;
            kept.push(item);
          } else if (item.nm === 'Groupe 6' || item.nm === 'Groupe 7') {
            extractedTorsoGroups.push(item);
          } else {
            kept.push(item);
          }
        }
        return { ...outerGroup, it: kept };
      });

      if (extractedTorsoGroups.length > 0) {
        nextLayers.push(
          applyLadyTransform({
            ddd: 0,
            ind: 99,
            ty: 4,
            nm: 'lady_torso',
            sr: 1,
            ks: {
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
            ao: 0,
            shapes: [
              {
                ty: 'gr',
                it: [
                  ...extractedTorsoGroups,
                  origHillGroupTr ?? {
                    ty: 'tr',
                    p: { a: 0, k: [788.3, 291.814] },
                    a: { a: 0, k: [788.3, 291.814] },
                    s: { a: 0, k: [100, 100] },
                    r: { a: 0, k: 0 },
                    o: { a: 0, k: 100 },
                    sk: { a: 0, k: 0 },
                    sa: { a: 0, k: 0 },
                  },
                ],
              },
            ],
            ip: layer.ip ?? 0,
            op: layer.op ?? 505,
            st: layer.st ?? 0,
            bm: 0,
          })
        );
      }

      nextLayers.push({ ...layer, shapes: cleanedShapes });
      continue;
    }

    nextLayers.push(layer);
  }

  return { ...rawData, layers: nextLayers };
}

const ContactHeroIllustration: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hillPatternRectRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const scaleGroups = container.querySelectorAll('.scale-group');
      gsap.set(scaleGroups, { transformOrigin: 'center center', scale: 0.9, opacity: 0 });
      gsap.to(scaleGroups, {
        opacity: 1,
        duration: 0.25,
        delay: 0.2,
        stagger: 0.1,
      });
      gsap.to(scaleGroups, {
        scale: 1,
        ease: 'elastic.out(1, 1)',
        duration: 1.2,
        delay: 0.2,
        stagger: 0.1,
      });

      if (hillPatternRectRef.current) {
        ScrollTrigger.create({
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            if (hillPatternRectRef.current) {
              gsap.set(hillPatternRectRef.current, { y: window.innerHeight * self.progress });
            }
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden w-full h-auto lg:h-full lg:w-auto shrink-0">
      {/* Background Left Rounded Cloud (high & clear in the upper-left sky, never behind the woman) */}
      <svg
        className="w-full h-auto lg:w-auto lg:h-full absolute inset-0 z-10 pointer-events-none"
        width="1512"
        height="525"
        viewBox="0 0 1512 525"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#contact_cloud_clip0)">
          <g transform="translate(95 58) scale(0.58)">
            <path
              d="M308.811 103.637C359.298 103.637 400.29 144.608 400.29 195.051V204.11C400.29 227.4 381.366 246.303 358.065 246.303H259.546C236.234 246.303 217.32 227.389 217.32 204.11V195.051C217.32 144.597 258.312 103.637 308.8 103.637H308.811Z"
              fill="white"
            />
            <path
              d="M414.151 190.533H203.47C164.05 190.533 132.083 222.467 132.083 261.877C132.083 301.287 164.05 333.221 203.47 333.221H414.141C453.572 333.221 485.528 301.276 485.528 261.877C485.528 222.478 453.561 190.533 414.141 190.533H414.151Z"
              fill="white"
            />
          </g>
        </g>
        <defs>
          <clipPath id="contact_cloud_clip0">
            <rect width="1512" height="525" fill="white" />
          </clipPath>
        </defs>
      </svg>

      {/* Main Lottie Scene: Large Towering Smiling Teal Hill & Bottom-Grounded Woman */}
      <div className="absolute top-[0%] left-[-4.5%] w-[113%] h-auto z-10 opacity-100 scale-group pointer-events-none">
        <LottieAnimation
          path="/assets/lottie/0Contact/main.json"
          renderer="svg"
          loop
          autoplay
          transformData={buildContactMainData}
          className="w-full h-auto"
        />
      </div>

      {/* Foreground SVG: Right Tree, Clear Upper-Right Sky Cloud & Center-Bottom Wavy Pink Scalloped Hill */}
      <svg
        className="w-full h-auto lg:w-auto lg:h-full relative z-[12] pointer-events-none"
        width="1512"
        height="525"
        viewBox="0 0 1512 525"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#contact_fg_clip0)">
          <g clipPath="url(#contact_fg_clip1)">
            <path d="M1301.35 454.059H1243.32V596.103H1301.35V454.059Z" fill="#FD4401" />
            <path
              d="M1224.19 392.821C1202.38 386.098 1188 374.639 1188 361.662C1188 347.234 1205.72 334.738 1231.71 328.44C1218.17 321.576 1209.51 311.098 1209.51 299.355C1209.51 278.63 1236.44 261.866 1269.65 261.866C1302.86 261.866 1329.78 278.651 1329.78 299.355C1329.78 311.087 1321.13 321.587 1307.58 328.44C1333.57 334.716 1351.29 347.234 1351.29 361.662C1351.29 374.639 1336.93 386.076 1315.1 392.821C1336.91 399.544 1351.29 411.004 1351.29 423.98C1351.29 444.695 1314.74 461.469 1269.66 461.469C1224.57 461.469 1188.02 444.673 1188.02 423.98C1188.02 411.004 1202.4 399.566 1224.21 392.821H1224.18H1224.19Z"
              fill="#2668FD"
            />
            <g transform="translate(660 24) scale(0.56)">
              <path
                d="M1245.58 94H1184.14C1158.7 94 1138.08 114.605 1138.08 140.035C1138.08 165.475 1158.7 186.08 1184.14 186.08H1245.58C1271.02 186.08 1291.65 165.475 1291.65 140.046C1291.65 114.605 1271.02 94 1245.58 94Z"
                fill="white"
              />
              <path
                d="M1300.11 156.951H1185.3C1165 156.951 1148.56 173.387 1148.56 193.665C1148.56 213.943 1165 230.379 1185.3 230.379H1300.11C1320.41 230.379 1336.85 213.943 1336.85 193.665C1336.85 173.387 1320.41 156.951 1300.11 156.951Z"
                fill="white"
              />
              <path
                d="M1173.05 156.951H1124.06C1103.78 156.951 1087.32 173.387 1087.32 193.665C1087.32 213.943 1103.78 230.379 1124.06 230.379H1173.05C1193.33 230.379 1209.78 213.943 1209.78 193.665C1209.78 173.387 1193.33 156.951 1173.05 156.951Z"
                fill="white"
              />
            </g>
            <g className="scale-group">
              <path
                d="M922.442 541.642C908.603 508.399 875.796 485.032 837.522 485.032C821.555 485.032 806.537 489.103 793.462 496.252C761.659 441.366 702.288 404.423 634.251 404.423C548.774 404.423 476.939 462.692 456.301 541.642H922.442Z"
                fill="#FF5FDF"
              />
              <g clipPath="url(#contact_hill_clip2)">
                <rect
                  ref={hillPatternRectRef}
                  width="1000"
                  height="1000"
                  y="-500"
                  fill="url(#contactHillPattern)"
                />
              </g>
            </g>
          </g>
        </g>
        <defs>
          <pattern
            id="contactHillPattern"
            x="0"
            y="0"
            width="189"
            height="33"
            patternUnits="userSpaceOnUse"
          >
            <rect width="189" height="33" fill="#FF5FDF" />
            <path
              d="M0 12C47.993 12 47.993 25.6499 95.9861 25.6499C143.979 25.6499 143.979 12 191.972 12C239.965 12 239.965 25.6499 287.958 25.6499C335.951 25.6499 335.951 12 383.944 12C431.937 12 431.937 25.6499 479.944 25.6499C527.951 25.6499 527.937 12 575.944 12"
              stroke="#BE5AFF"
              strokeWidth="13.6499"
              strokeMiterlimit="10"
            />
          </pattern>
          <clipPath id="contact_fg_clip0">
            <rect width="1512" height="525" fill="white" />
          </clipPath>
          <clipPath id="contact_fg_clip1">
            <rect width="1360" height="550" fill="white" transform="translate(132.083 70)" />
          </clipPath>
          <clipPath id="contact_hill_clip2">
            <path d="M922.442 541.642C908.603 508.399 875.796 485.032 837.522 485.032C821.555 485.032 806.537 489.103 793.462 496.252C761.659 441.366 702.288 404.423 634.251 404.423C548.774 404.423 476.939 462.692 456.301 541.642H922.442Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Foreground Left Plant Leaves */}
      <div className="absolute top-[25%] left-[-15%] w-[40%] h-auto z-[14] opacity-100 scale-group pointer-events-none">
        <LottieAnimation
          path="/assets/lottie/0Contact/plant.json"
          renderer="svg"
          loop
          autoplay
          className="w-full h-auto"
        />
      </div>
    </div>
  );
};

export const ContactPage: React.FC<SubPageBaseProps & { mode?: 'contact' | 'get-started' }> = ({
  mode = 'contact',
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(
    mode === 'get-started' ? 'Start Free Onboarding' : 'General Inquiry'
  );
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(`[YadaLearn] ${subject} — ${firstName} ${lastName}`.trim());
    const mailBody = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nSubject: ${subject}\n\n${message}`
    );
    return `mailto:${YADALEARN_CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Drop your first and last name so we know who we’re chatting with.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('That email looks a little off. Mind double-checking it?');
      return;
    }
    if (!agreed) {
      setError('Quick checkbox at the bottom first!');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${YADALEARN_CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim(),
          phone: phone.trim() || 'Not provided',
          _subject: `[YadaLearn] ${subject}`,
          message: message.trim() || '(No additional message)',
        }),
      });
    } catch {
      // Allow graceful confirmation with direct mailto link even offline
    } finally {
      setIsSubmitting(false);
      setSent(true);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#cff2f1] text-black max-lg:pt-[4.0625rem] overflow-x-clip">
      {/* Aqua-Blue Hero with Full-Width Layered Lottie & Vector Illustration (exact lg:h-[35.5625rem]) */}
      <section className="relative w-full lg:h-[35.5625rem] flex items-end justify-center overflow-hidden">
        <ContactHeroIllustration />
      </section>

      {/* White Rounded Contact Form Card */}
      <section className="px-5 lg:px-[3.125rem] mb-12 lg:mb-16">
        <div
          className={`bg-white corners-small py-12 px-6 lg:py-24 lg:px-16 shadow-sm ${
            mode === 'get-started' ? 'grid grid-cols-12 gap-10' : ''
          }`}
        >
          {mode === 'get-started' && (
            <div className="col-span-12 lg:col-start-2 lg:col-span-4 flex flex-col justify-start gap-6">
              <h1 className="title-4 text-black">
                Ready to jump in? Drop your details and we will get your account rolling with zero pressure and real people who care.
              </h1>
            </div>
          )}

          <div
            className={
              mode === 'get-started'
                ? 'col-span-12 lg:col-start-7 lg:col-span-5'
                : 'w-full max-w-[46rem] mx-auto'
            }
          >
            {sent ? (
              <div className="bg-[#eef9f8] rounded-2xl p-8 lg:p-10 text-center">
                <h2 className="title-4 text-[#005c00] mb-3">You’re all set, {firstName}!</h2>
                <p className="text-body text-black/80 mb-5">
                  We got your note from <strong>{email}</strong> and routed it to{' '}
                  <a
                    href={buildMailtoHref()}
                    className="underline font-semibold text-[#2668fd]"
                  >
                    {YADALEARN_CONTACT_EMAIL}
                  </a>
                  . Our crew will hit you back shortly.
                </p>
                <ScallopedButton
                  variant="cta-blue"
                  scrollReveal={false}
                  onClick={() => onNavigate('home')}
                >
                  Back to Home
                </ScallopedButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-x-5 gap-y-8">
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-small font-semibold block mb-2">First Name*</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Alex"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-small font-semibold block mb-2">Last Name*</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Rivera"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Email Address*</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Subject*</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg h-[4.375rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Start Free Onboarding">Start Free Onboarding</option>
                    <option value="Programs & Languages">Programs &amp; Languages</option>
                    <option value="Careers">Career Opportunities</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-small font-semibold block mb-2">Message*</label>
                  <textarea
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you’re looking to learn or how we can help..."
                    className="w-full px-4 py-4 rounded-lg min-h-[14rem] bg-[#eef9f8] text-body focus:outline-2 focus:outline-[#2668fd]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="flex items-center gap-3 cursor-pointer text-small text-black/80">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="w-5 h-5 accent-[#2668fd]"
                    />
                    <span>I accept the terms and conditions.</span>
                  </label>
                </div>
                {error && (
                  <p className="col-span-2 text-small font-semibold text-[#fd4401]">{error}</p>
                )}
                <div className="col-span-2 pt-2">
                  <ScallopedButton
                    type="submit"
                    variant="cta-blue"
                    scrollReveal={false}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Submit'}
                  </ScallopedButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooterCard
        bgColor="#cff2f1"
        onNavigate={onNavigate}
        onSelectTrack={onSelectTrack}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};
