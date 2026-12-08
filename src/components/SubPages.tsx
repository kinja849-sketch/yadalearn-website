import React, { useEffect, useState } from 'react';
import {
  CAREER_BENEFITS,
  GENERATED_IMAGES,
  ProgramTrack,
  TESTIMONIALS,
} from '../data/yadalearnData';
import { LottieAnimation } from './LottieAnimation';
import { FloatingCloudShape, ScallopedButton } from './ScallopedButton';
import { SplitScale } from './SplitScale';
import { SiteFooterCard } from './SiteFooterCard';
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

      {/* Section 3: Panoramic Story Illustration Band (`1444x1089` Layered Photo + #FFC800 Yellow Scene + Lotties + Crisp Foreground Cutout) */}
      <section className="relative w-full overflow-x-clip">
        <div
          style={{ clipPath: 'polygon(0% 10%, 0% 92%, 100% 98%, 100% 0%)' }}
          className="relative w-full overflow-hidden"
        >
          {/* Layer 0: Base 1444x1089 photo + organic #FFC800 yellow swoop cleanly behind subjects */}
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
            <path
              d="M470 -10 C295 60 255 260 345 455 C405 585 335 760 325 1089 L645 1089 C605 900 720 695 795 485 C860 305 1035 285 1135 385 C1225 475 1300 320 1345 -10 Z"
              fill="#FFC800"
            />
          </svg>

          {/* Layer 1: Lotties flowing inside & along the yellow scene at original proportions */}
          <LottieAnimation
            path="/assets/lottie/0Our-Story/helicopter.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[11%] left-[8%] w-[28%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Our-Story/butterfly-2.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[-1%] left-[45%] w-[28%] h-auto z-10 pointer-events-none"
          />
          <LottieAnimation
            path="/assets/lottie/0Our-Story/butterfly.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[0.5%] left-[64%] w-[28%] h-auto z-10 pointer-events-none"
          />

          {/* Layer 2: Lossless 1444x1089 foreground cutout so yellow & butterflies stay behind subjects */}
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

          {/* Corner floral cluster tucked into the bottom-right corner */}
          <LottieAnimation
            path="/assets/lottie/0Our-Story/flowers-corner.json"
            renderer="svg"
            loop
            autoplay
            className="absolute bottom-[-8%] right-[-5%] w-[32%] h-auto z-[14] pointer-events-none"
          />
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
                      className="w-full h-full object-cover"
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
  return (
    <div className="w-full bg-[#f3efe0] text-black overflow-x-clip">
      {/* Section 1: Careers Hero (Blue Stage + Hills SVG + Head & Person Lotties + Hot-Air Balloon SVG) */}
      <section className="relative top-0 left-0 w-full h-[64rem] lg:h-[88rem] bg-[#2668fd] overflow-hidden">
        <FloatingCloudShape
          variant={2}
          scale={0.75}
          isStatic
          className="pointer-events-none absolute top-[-3rem] left-[22rem] z-0 opacity-95"
        />
        <FloatingCloudShape
          variant={2}
          scale={0.75}
          isStatic
          className="pointer-events-none absolute top-[50rem] lg:top-[62rem] left-0 z-0 opacity-90"
        />

        {/* Exact Reference 1767x1243 Landscape Hills + Head & Person Lotties */}
        <div className="absolute bottom-[-6%] left-[-2rem] lg:bottom-[-32%] lg:left-[58%] lg:-translate-x-1/2 w-[30.1875rem] md:w-[42rem] lg:w-[104rem] h-auto pointer-events-none z-10">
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

        {/* Exact Reference Hot-Air Balloon Vector (`163x248`) */}
        <div className="absolute top-[38rem] left-[15rem] lg:top-[31rem] lg:left-[64rem] z-20 pointer-events-none">
          <CareersHotAirBalloonSvg />
        </div>

        <div className="grid-full relative z-20">
          <div className="col-start-1 lg:col-start-2 col-span-12 mb-6 lg:mb-8 mt-[8.5rem] lg:mt-[12.5rem]">
            <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#2cd1d0] text-black text-xs font-bold uppercase tracking-wider">
              Careers
            </span>
          </div>

          <div className="col-start-1 col-span-12 md:col-span-9 lg:col-start-2 lg:col-span-9 pr-4 lg:pr-12">
            <SplitScale
              as="h1"
              mode="lines"
              lines={['Join a Team That', 'Makes Learning', 'Click For Life']}
              className="title-1 text-[#ffa8e5] mb-8"
              style={{ fontSize: 'clamp(4rem, 9.2vw, 9.75rem)', lineHeight: '86%' }}
            />
            <p className="text-body text-white/95 max-w-[42ch] mb-8">
              We are building a warm, human-first platform where teachers, students, institutions, and parents stay genuinely connected. Come teach, design, or build with us from anywhere.
            </p>
            <ScallopedButton
              variant="cta-yellow"
              scrollReveal={false}
              onClick={() => {
                document.getElementById('come-build-with-us')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Come build with us
            </ScallopedButton>
          </div>
        </div>
      </section>

      {/* Section 2: White Rounded Benefits Card */}
      <section className="px-5 lg:px-[3.125rem] -mt-12 relative z-20 mb-20 lg:mb-28">
        <div className="bg-white corners-small py-12 px-6 lg:py-24 lg:px-16 grid grid-cols-12 gap-10 shadow-sm">
          <div className="col-span-12 lg:col-start-2 lg:col-span-4">
            <span className="tag mb-5">Perks &amp; Benefits</span>
            <h2 className="title-4 text-black">
              Designed so you actually enjoy logging in every day.
            </h2>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-5 space-y-7">
            {CAREER_BENEFITS.map((ben, idx) => (
              <div key={ben.id} className="flex items-start gap-5">
                <div className="btn-round !w-[3.25rem] !h-[3.25rem] !bg-[#ffcccd] shrink-0 text-[#2668fd] font-extrabold text-sm">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="title-5 text-black mb-1">{ben.title}</h3>
                  <p className="text-body text-black/75">{ben.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Educator Quote Block */}
      <section className="w-full py-12 lg:py-20">
        <div className="grid-full items-center">
          <div className="col-span-12 lg:col-start-2 lg:col-span-3 flex justify-center">
            <div className="relative w-[16rem] h-[16rem] lg:w-[20rem] lg:h-[20rem]">
              <svg
                aria-hidden="true"
                width="78"
                height="92"
                viewBox="0 0 78 92"
                fill="none"
                className="absolute top-3 -left-6 w-[3.8rem] lg:w-[4.6rem] h-auto z-20 pointer-events-none"
              >
                <path
                  d="M44.5 2.4C60.2 -3.1 76.8 9.2 77.6 26.8C78.4 44.5 64.2 56.1 58.6 71.4C53 86.7 36.4 95.8 20.8 89.2C5.2 82.6 -4.6 64.1 2.4 47.2C9.4 30.3 28.8 7.9 44.5 2.4Z"
                  fill="#FD4401"
                />
              </svg>
              <div className="w-full h-full rounded-full overflow-hidden bg-[#2668fd] shadow-lg relative z-10">
                <img
                  src={GENERATED_IMAGES.portraitTwo}
                  alt="Maya R."
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-start-6 lg:col-span-6 mt-8 lg:mt-0">
            <p className="title-3 text-[#2668fd] mb-8 leading-[100%]">
              “Zero busywork, super supportive crew, and students who actually look forward to class. Best teaching setup I’ve ever had.”
            </p>
            <span className="text-body font-bold text-black block">Maya R.</span>
            <span className="text-small text-black/65">Lead Language Educator</span>
          </div>
        </div>
      </section>

      {/* Panoramic Careers Illustration Band (`1444x1089` PNG + Seamless Background Lotties) */}
      <section className="relative w-full overflow-x-clip py-4">
        <div
          style={{ clipPath: 'polygon(0% 10%, 0% 92%, 100% 98%, 100% 0%)' }}
          className="relative w-full overflow-hidden"
        >
          <img
            src="/assets/img/careers-hero-custom.png"
            alt="Educator guiding a student at a desk"
            width={1444}
            height={1089}
            className="w-full h-auto block select-none"
          />

          <LottieAnimation
            path="/assets/lottie/0Career/saturn.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[9%] left-[12%] w-[16%] h-auto z-10 pointer-events-none opacity-90"
          />
          <LottieAnimation
            path="/assets/lottie/0Career/stars.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[6%] left-[51%] w-[13%] h-auto z-10 pointer-events-none opacity-90"
          />
          <LottieAnimation
            path="/assets/lottie/0Career/balloon.json"
            renderer="svg"
            loop
            autoplay
            className="absolute top-[10%] left-[78%] w-[19%] h-auto z-10 pointer-events-none opacity-90"
          />
        </div>
      </section>

      {/* Section 4: Come Build With Us */}
      <section id="come-build-with-us" className="px-5 lg:px-[3.125rem] py-16 lg:py-24">
        <div>
          <h2 className="title-2 text-[#fd4401]">Come Build With Us</h2>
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
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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
    setSent(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#cff2f1] text-black overflow-x-clip">
      {/* Aqua-Blue Hero with Layered Lottie Animations (exact lg:h-[35.5625rem]) */}
      <section className="relative w-full h-[22rem] lg:h-[35.5625rem] flex items-end justify-center overflow-hidden pt-24">
        <FloatingCloudShape
          variant={1}
          scale={0.65}
          isStatic
          className="absolute top-[7rem] left-[8%] z-10 opacity-95"
        />
        <FloatingCloudShape
          variant={2}
          scale={0.6}
          isStatic
          className="absolute top-[8.5rem] right-[10%] z-10 opacity-95"
        />

        {/* Contact Hero Lottie Scene */}
        <div className="relative w-full max-w-[68rem] mx-auto flex items-end justify-center z-10">
          <div className="w-[56%] lg:w-[50%]">
            <LottieAnimation
              path="/assets/lottie/0Contact/main.json"
              renderer="svg"
              loop
              autoplay
              className="w-full h-auto"
            />
          </div>
          <div className="w-[24%] lg:w-[20%] -ml-6">
            <LottieAnimation
              path="/assets/lottie/0Contact/plant.json"
              renderer="svg"
              loop
              autoplay
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* White Rounded 2-Column Contact Form Card */}
      <section className="px-5 lg:px-[3.125rem] mb-12 lg:mb-16">
        <div className="bg-white corners-small py-12 px-6 lg:py-24 lg:px-16 grid grid-cols-12 gap-10 shadow-sm">
          <div className="col-span-12 lg:col-start-2 lg:col-span-4 flex flex-col justify-start gap-6">
            <h1 className="title-4 text-black">
              {mode === 'get-started'
                ? 'Ready to jump in? Drop your details and we will get your account rolling with zero pressure and real people who care.'
                : 'Whether you need support, have a quick question, or just want to say hey, we are here with real people who care.'}
            </h1>
            <div className="space-y-3 text-body text-black/80">
              <p>
                <a href="mailto:hello@yadalearn.com" className="underline hover:text-[#2668fd]">
                  hello@yadalearn.com
                </a>
              </p>
              <p>Live Classes, Institutions, Study Buddy &amp; Family Sync</p>
              <div className="pt-4">
                <p className="font-bold text-black">Support Hours</p>
                <p className="text-small text-black/70">Monday to Saturday, 9am to 8pm</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-start-7 lg:col-span-5">
            {sent ? (
              <div className="bg-[#eef9f8] rounded-2xl p-8 lg:p-10 text-center">
                <h2 className="title-4 text-[#005c00] mb-3">You’re all set, {firstName}!</h2>
                <p className="text-body text-black/80 mb-8">
                  We got your note for <strong>{email}</strong>. Our crew will hit you back shortly.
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
                  <ScallopedButton type="submit" variant="cta-blue" scrollReveal={false}>
                    Submit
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
