import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2, VolumeX } from 'lucide-react';
import { FAQ_ITEMS } from '../data/yadalearnData';
import { ScallopedButton } from './ScallopedButton';
import { faqSoundEngine } from '../utils/faqSoundEngine';

gsap.registerPlugin(ScrollTrigger);

interface FaqScrollChatProps {
  onContactClick: () => void;
}

function renderAnimatedHeadline(lines: string[]) {
  return lines.map((line, lineIdx) => (
    <span key={lineIdx} className="block">
      {line.split('').map((ch, idx) => {
        if (ch === ' ') {
          return (
            <span key={idx} className="inline-block w-[0.26em]">
              {' '}
            </span>
          );
        }
        return (
          <span key={idx} className="faq-title-clip">
            <span className="faq-title-char inline-block will-change-transform">{ch}</span>
          </span>
        );
      })}
    </span>
  ));
}

export const FaqScrollChat: React.FC<FaqScrollChatProps> = ({ onContactClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [isMuted, setIsMuted] = useState(false);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => faqSoundEngine.unlock();
    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'touchstart',
      'keydown',
      'wheel',
      'scroll',
    ];
    events.forEach((ev) => window.addEventListener(ev, unlock, { passive: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock));
    };
  }, []);

  // GSAP ScrollTrigger per-item 4-stage bidirectional chat state machine (naturally scrollable)
  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = itemRefs.current.filter(Boolean) as HTMLLIElement[];

    if (prefersReducedMotion) {
      items.forEach((item) => {
        const fullQ = item.dataset.question || '';
        const qBlock = item.querySelector('.faq-question-block');
        const qText = item.querySelector('.faq-question-text');
        const qAvatar = item.querySelector('.faq-question-avatar');
        const aBlock = item.querySelector('.faq-answer-block');
        const aAvatar = item.querySelector('.faq-answer-avatar');

        item.classList.add('in-view');
        if (qText) qText.textContent = fullQ;
        qBlock?.classList.add('sent');
        qAvatar?.classList.add('visible');
        aBlock?.classList.add('open');
        aAvatar?.classList.add('visible');
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Staggered character reveal on FAQ heading
      if (headingRef.current) {
        const chars = headingRef.current.querySelectorAll('.faq-title-char');
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { y: '108%', opacity: 0 },
            {
              y: '0%',
              opacity: 1,
              duration: 0.72,
              stagger: 0.025,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      }

      // Per-item ScrollTrigger state machine
      items.forEach((item) => {
        const fullQuestion = item.dataset.question || '';
        const qBlock = item.querySelector('.faq-question-block');
        const qText = item.querySelector('.faq-question-text');
        const qCursor = item.querySelector('.faq-typing-cursor');
        const qAvatar = item.querySelector('.faq-question-avatar');
        const typingBlock = item.querySelector('.faq-typing-block');
        const aBlock = item.querySelector('.faq-answer-block');
        const aAvatar = item.querySelector('.faq-answer-avatar');

        let questionTypingPlayed = false;
        let lastTypingChar = 0;
        let sentPlayed = false;
        let coachTypingPlayed = false;
        let receivedPlayed = false;

        const setCursorVisible = (visible: boolean) => {
          if (qCursor instanceof HTMLElement) {
            qCursor.style.display = visible ? 'inline-block' : 'none';
          }
        };

        const resetAll = () => {
          item.classList.remove('in-view');
          qBlock?.classList.remove('typing', 'sent');
          qAvatar?.classList.remove('visible');
          typingBlock?.classList.remove('active');
          aBlock?.classList.remove('open');
          aAvatar?.classList.remove('visible');
          if (qText) qText.textContent = '';
          setCursorVisible(false);

          questionTypingPlayed = false;
          lastTypingChar = 0;
          sentPlayed = false;
          coachTypingPlayed = false;
          receivedPlayed = false;
        };

        const lockFinal = () => {
          item.classList.add('in-view');
          if (qText) qText.textContent = fullQuestion;
          qBlock?.classList.remove('typing');
          qBlock?.classList.add('sent');
          qAvatar?.classList.add('visible');
          setCursorVisible(false);
          typingBlock?.classList.remove('active');
          aBlock?.classList.add('open');
          aAvatar?.classList.add('visible');
        };

        resetAll();

        ScrollTrigger.create({
          trigger: item,
          start: 'top 84%',
          end: 'top 22%',
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const c = self.progress;

            if (c < 0.04) {
              resetAll();
              return;
            }

            item.classList.add('in-view');
            qAvatar?.classList.add('visible');

            if (c < 0.38) {
              // Stage 1: Question typing
              qBlock?.classList.remove('sent');
              qBlock?.classList.add('typing');
              setCursorVisible(true);
              typingBlock?.classList.remove('active');
              aBlock?.classList.remove('open');
              aAvatar?.classList.remove('visible');

              sentPlayed = false;
              coachTypingPlayed = false;
              receivedPlayed = false;

              const progress = Math.min(1, Math.max(0, (c - 0.04) / 0.34));
              const charCount = Math.max(1, Math.floor(progress * fullQuestion.length));
              if (qText) qText.textContent = fullQuestion.slice(0, charCount);

              if (self.direction > 0) {
                if (!questionTypingPlayed) {
                  questionTypingPlayed = true;
                  lastTypingChar = charCount;
                  faqSoundEngine.playMessengerTyping(0.32);
                } else if (charCount - lastTypingChar >= 10) {
                  lastTypingChar = charCount;
                  faqSoundEngine.playMessengerTyping(0.24);
                }
              } else {
                lastTypingChar = charCount;
              }
            } else if (c < 0.64) {
              // Stage 2 & 3: Question sent, coach typing indicator active
              if (qText) qText.textContent = fullQuestion;
              qBlock?.classList.remove('typing');
              qBlock?.classList.add('sent');
              setCursorVisible(false);

              typingBlock?.classList.add('active');
              aBlock?.classList.remove('open');
              aAvatar?.classList.remove('visible');
              receivedPlayed = false;

              if (self.direction > 0) {
                if (!sentPlayed) {
                  sentPlayed = true;
                  faqSoundEngine.playMessengerSend(0.45);
                }
                if (!coachTypingPlayed) {
                  coachTypingPlayed = true;
                  faqSoundEngine.playMessengerTyping(0.35);
                }
              }
            } else {
              // Stage 4: Answer revealed
              if (qText) qText.textContent = fullQuestion;
              qBlock?.classList.remove('typing');
              qBlock?.classList.add('sent');
              setCursorVisible(false);

              typingBlock?.classList.remove('active');
              aBlock?.classList.add('open');
              aAvatar?.classList.add('visible');

              if (self.direction > 0) {
                if (!sentPlayed) {
                  sentPlayed = true;
                }
                if (!receivedPlayed) {
                  receivedPlayed = true;
                  faqSoundEngine.playMessengerReceive(0.5);
                }
              }
            }
          },
          onLeave: lockFinal,
          onLeaveBack: resetAll,
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    faqSoundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      faqSoundEngine.playMessengerReceive(0.35);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#44678a] pt-28 sm:pt-32 pb-28 sm:pb-24 px-5 sm:px-10 overflow-x-clip"
      aria-labelledby="faq-heading"
    >
      {/* Full-bleed Fixed Torn-Paper Main Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: 'url(/assets/img/faq-torn-paper-bg.jpg)' }}
      />

      {/* Naturally Scrollable Conversation Stream */}
      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Intro Hero Block */}
        <header className="min-h-[38dvh] sm:min-h-[44dvh] py-10 sm:py-12 mb-4 flex flex-col items-center justify-center text-center">
          <h1
            ref={headingRef}
            id="faq-heading"
            className="font-black uppercase text-[#037D43] leading-[0.84] tracking-[-0.02em] select-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.5rem, 10.5vw, 7.75rem)',
            }}
          >
            {renderAnimatedHeadline(['MOST COMMON', 'QUESTIONS'])}
          </h1>

          <p className="mt-6 max-w-md text-sm sm:text-base font-semibold text-[#02351C]/80 leading-relaxed">
            Scroll down slowly to follow the conversation, and scroll back up to watch it rewind.
          </p>
        </header>

        {/* Scrollable Two-Sided Chat Thread */}
        <ul className="mt-2 pl-2 pr-2 sm:pl-4 sm:pr-4 flex flex-col gap-6 sm:gap-8">
          {FAQ_ITEMS.map((item, idx) => (
            <li
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              data-question={item.question}
              className="faq-chat-item py-5 sm:py-7 flex flex-col justify-center gap-5 sm:gap-7"
            >
              {/* Left-Aligned Question Bubble (Yellow + Circular Man Avatar) */}
              <div className="mr-auto max-w-[92%] sm:max-w-[82%] relative">
                <div className="faq-question-block relative bg-[#F7F15C] text-[#02351C] rounded-[24px] sm:rounded-[28px] border-[3px] border-[#FFFFFF] px-6 py-4 sm:px-8 sm:py-5">
                  <p className="relative text-sm sm:text-base lg:text-[17px] font-bold leading-snug pl-4 sm:pl-5">
                    <span aria-hidden="true" className="invisible select-none">
                      {item.question}
                    </span>
                    <span className="absolute inset-0 pl-4 sm:pl-5">
                      <span className="faq-question-text" />
                      <span className="faq-typing-cursor" aria-hidden="true">
                        |
                      </span>
                    </span>
                  </p>

                  {/* Circular Man Avatar Badge (Bottom-Left) */}
                  <div className="faq-question-avatar faq-avatar-badge absolute -left-3 sm:-left-5 -bottom-4 sm:-bottom-5 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#037D43] border-[3px] border-[#FFFFFF] shadow-lg overflow-hidden">
                    <img
                      src="/assets/img/faq-man.png"
                      alt="Student asking"
                      className="w-full h-full object-cover object-[58%_24%] scale-[1.35]"
                    />
                  </div>
                </div>
              </div>

              {/* Right-Aligned Typing Indicator & Answer Bubble (Lime + Circular Woman Avatar) */}
              <div className="relative flex flex-col ml-auto w-full items-end">
                {/* Bouncing Typing Pill (overlaid at top-right so toggling never shifts layout height) */}
                <div
                  aria-hidden="true"
                  className="faq-typing-block absolute top-0 right-0 z-10 bg-[#85C431] rounded-[20px] sm:rounded-[24px] border-[3px] border-[#FFFFFF] px-4 py-2.5 shadow-md pointer-events-none"
                >
                  <div className="flex items-center gap-[5px] px-1.5 py-1">
                    <span className="faq-dot" style={{ animationDelay: '0s' }} />
                    <span className="faq-dot" style={{ animationDelay: '0.18s' }} />
                    <span className="faq-dot" style={{ animationDelay: '0.36s' }} />
                  </div>
                </div>

                {/* Answer Bubble */}
                <div className="faq-answer-block relative max-w-[92%] sm:max-w-[82%]">
                  <div className="bg-[#85C431] text-[#02351C] rounded-[24px] sm:rounded-[28px] border-[3px] border-[#FFFFFF] px-6 py-4 sm:px-8 sm:py-5 shadow-xl">
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#02351C]/75 mb-1.5">
                      {item.category}
                    </span>
                    <p className="text-sm sm:text-base lg:text-[17px] font-bold leading-snug pr-4 sm:pr-5">
                      {item.answer}
                    </p>
                  </div>

                  {/* Circular Woman Avatar Badge (Bottom-Right) */}
                  <div className="faq-answer-avatar faq-avatar-badge absolute -right-3 sm:-right-5 -bottom-4 sm:-bottom-5 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#85C431] border-[3px] border-[#FFFFFF] shadow-lg overflow-hidden">
                    <img
                      src="/assets/img/faq-woman.png"
                      alt="YadaLearn specialist"
                      className="w-full h-full object-cover object-top scale-110"
                    />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom Contact CTA */}
        <div className="mt-8 mb-6 flex flex-col items-center text-center gap-5">
          <p className="text-base sm:text-lg font-bold text-[#02351C]/90">
            Still have a question for our team?
          </p>
          <ScallopedButton variant="cta-blue" scrollReveal={false} onClick={onContactClick}>
            Contact us
          </ScallopedButton>
        </div>
      </div>

      {/* Floating Sound Toggle Pill */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={!isMuted}
        aria-label={isMuted ? 'Unmute Messenger typing sounds' : 'Mute Messenger typing sounds'}
        title={isMuted ? 'Typing Sound: Off' : 'Typing Sound: On'}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#037D43]/95 hover:bg-[#037D43] text-[#F4F4F2] border-2 border-[#F4F4F2]/90 px-3.5 py-2 shadow-lg backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-[#F7F15C]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#F7F15C]" />
        )}
        <span className="text-xs font-bold tracking-wide">
          {isMuted ? 'Sound Off' : 'Sound On'}
        </span>
      </button>
    </section>
  );
};
