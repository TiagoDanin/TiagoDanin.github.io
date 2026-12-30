'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

import styles from './wrapped.module.css';

export interface StoryScenes {
  start: { title: string; time: string; date: string; messages: { from: string; text: string }[] };
  messages: { title: string; number: string; unit: string; note: string };
  hour: { title: string; number: string; note: string };
  love: { title: string; number: string; unit: string; note: string };
  laughs: { title: string; number: string; unit: string; sound: string };
  streak: { title: string; number: string; note: string };
}

export interface StoryPlayerProps {
  scenes: StoryScenes;
  labels: { label: string; previous: string; next: string; pause: string; play: string; note: string };
  /** The headline and store links, on the same colour as the scene. */
  children: ReactNode;
}

/** Ground, card and text colours of each scene, as the app draws them. */
const COLORS = [
  { ground: '#c4124c', card: '#8f0f3a', ink: '#ffffff', mark: '#ffffff' },
  { ground: '#4a1bd1', card: '#3a10b0', ink: '#ffffff', mark: '#ffe45c' },
  { ground: '#ff9f2e', card: '#ff831a', ink: '#1c0f02', mark: '#1c0f02' },
  { ground: '#c30f2b', card: '#a50b22', ink: '#ffffff', mark: '#c30f2b' },
  { ground: '#c6f432', card: '#b4e41b', ink: '#141b02', mark: '#141b02' },
  { ground: '#17483a', card: '#0f372b', ink: '#ffffff', mark: '#7af0b0' },
];

const SCENE_MS = 4500;
const BARS = [40, 88, 96, 84, 90, 97, 86, 93, 99, 88, 84, 95, 70, 88, 82, 91, 97, 89, 94, 86, 98, 90, 95, 38];
const LAUGHS = [
  [8, 9, 1.2], [58, 6, 0.8], [74, 17, 1.5], [14, 24, 0.7], [66, 29, 0.9], [6, 66, 0.9], [60, 70, 1.4], [28, 78, 1.8], [74, 85, 0.9], [10, 90, 1],
];

export function Heart({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden={children ? undefined : true} fill="currentColor">
      <path d="M50 92C18 66 0 48 0 27 0 11 12 0 27 0c9 0 18 5 23 13C55 5 64 0 73 0c15 0 27 11 27 27 0 21-18 39-50 65Z" />
      {children}
    </svg>
  );
}

function scenesOf(s: StoryScenes): ReactNode[] {
  return [
    <div key="start" className={styles.lock}>
      <p>{s.start.title}</p>
      <p className={styles.clock}>{s.start.time}</p>
      <p className={styles.small}>{s.start.date}</p>
      <ul>
        {s.start.messages.map((message) => (
          <li key={message.text}>
            <strong>{message.from}</strong>
            {message.text}
          </li>
        ))}
      </ul>
    </div>,
    <div key="messages">
      <p className={styles.sceneTitle}>{s.messages.title}</p>
      <p className={styles.huge}>{s.messages.number}</p>
      <p className={styles.sceneTitle}>{s.messages.unit}</p>
      <div className={styles.bars} aria-hidden>
        {BARS.map((height, index) => (
          <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 25}ms` }} />
        ))}
      </div>
      <p className={styles.small}>{s.messages.note}</p>
    </div>,
    <div key="hour" className={styles.centered}>
      <p className={styles.sceneTitle}>{s.hour.title}</p>
      <div className={styles.dial}>
        {Array.from({ length: 24 }, (_, hour) => (
          <i
            key={hour}
            aria-hidden
            style={{ '--turn': `${hour * 15}deg`, '--size': hour === 22 ? 1 : 0.35 + 0.25 * Math.abs(Math.cos(((hour - 22) * Math.PI) / 24)) } as CSSProperties}
            data-peak={hour === 22 || undefined}
          />
        ))}
        <span>{s.hour.number}</span>
      </div>
      <p>{s.hour.note}</p>
    </div>,
    <div key="love" className={styles.centered}>
      <p className={styles.sceneTitle}>{s.love.title}</p>
      <div className={styles.loveHeart}>
        <Heart />
        <span>{s.love.number}</span>
      </div>
      <p className={styles.sceneTitle}>{s.love.unit}</p>
      <p className={styles.small}>{s.love.note}</p>
    </div>,
    <div key="laughs" className={styles.centered}>
      {LAUGHS.map(([left, top, size]) => (
        <span key={`${left}-${top}`} aria-hidden className={styles.laugh} style={{ left: `${left}%`, top: `${top}%`, fontSize: `${size}em` }}>
          {s.laughs.sound}
        </span>
      ))}
      <p className={styles.sceneTitle}>{s.laughs.title}</p>
      <p className={styles.huge}>{s.laughs.number}</p>
      <p className={styles.sceneTitle}>{s.laughs.unit}</p>
    </div>,
    <div key="streak">
      <p className={styles.sceneTitle}>{s.streak.title}</p>
      <div className={styles.hearts} aria-hidden>
        {Array.from({ length: 63 }, (_, index) => (
          <Heart key={index} />
        ))}
      </div>
      <p className={styles.streakNumber}>{s.streak.number}</p>
      <p className={styles.small}>{s.streak.note}</p>
    </div>,
  ];
}

/**
 * The hero of Love Wrapped: a story that plays like the app's, and colours the
 * whole section with the scene on screen. It starts paused for whoever asked
 * the system for less motion.
 */
export function StoryPlayer({ scenes, labels, children }: StoryPlayerProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const list = scenesOf(scenes);
  const color = COLORS[index];

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % COLORS.length), SCENE_MS);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const go = (step: number) => setIndex((index + step + COLORS.length) % COLORS.length);

  return (
    <section
      className={styles.hero}
      style={{ '--ground': color.ground, '--card': color.card, '--ink': color.ink, '--mark': color.mark } as CSSProperties}
    >
      <div className={styles.heroGrid}>
        <div className={styles.heroText}>{children}</div>
        <div className={styles.player} role="group" aria-label={labels.label}>
          <div className={styles.progress} aria-hidden>
            {list.map((_, position) => (
              <i key={position} data-state={position < index ? 'done' : position === index ? (playing ? 'playing' : 'done') : 'next'} />
            ))}
          </div>
          <div className={styles.scene} key={index}>
            {list[index]}
          </div>
          <div className={styles.controls}>
            <button type="button" onClick={() => go(-1)} aria-label={labels.previous}>
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? labels.pause : labels.play}>
              {playing ? <Pause /> : <Play />}
            </button>
            <button type="button" onClick={() => go(1)} aria-label={labels.next}>
              <ChevronRight />
            </button>
          </div>
          <p className={styles.playerNote}>{labels.note}</p>
        </div>
      </div>
    </section>
  );
}
