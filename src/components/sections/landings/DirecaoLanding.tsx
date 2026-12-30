import Image from 'next/image';
import Link from 'next/link';

import { poppins } from '@/fonts/landings';
import { localePath } from '@/lib/i18n/locales';
import { cn } from '@/lib/utils';

import { SignQuiz, type QuizCopy } from './SignQuiz';
import type { LandingProps } from './WrappedLanding';
import styles from './direcao.module.css';

export interface DirecaoCopy {
  name: string;
  headline: string;
  headlinePlate: string;
  lead: string;
  playLabel: string;
  appStoreLabel: string;
  quiz: QuizCopy;
  exam: { title: string; text: string; signs: { number: string; label: string }[]; source: string };
  road: { image: string; plate: string; text: string; alt: string }[];
  plans: {
    title: string;
    free: { title: string; items: string[] };
    premium: { title: string; items: string[]; note: string };
  };
  sources: { title: string; text: string; links: { label: string; url: string }[] };
  closing: { title: string; plate: string };
  policy: string;
  allApps: string;
}

const ART = '/images/apps/direcao-facil/landing';

/** The landing page of Direção Fácil: a road, its signs and a quiz to answer. */
export function DirecaoLanding({ copy, locale, icon, playUrl, appStoreUrl }: LandingProps<DirecaoCopy>) {
  const stores = (
    <div className={styles.stores}>
      <a className={styles.key} href={playUrl} target="_blank" rel="noopener noreferrer">{copy.playLabel}</a>
      {appStoreUrl && <a className={styles.key} href={appStoreUrl} target="_blank" rel="noopener noreferrer">{copy.appStoreLabel}</a>}
    </div>
  );

  return (
    <div className={cn(styles.page, poppins.variable)}>
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.brand}>
              <Image src={icon} alt="" width={48} height={48} />
              {copy.name}
            </p>
            <h1>
              {copy.headline} <span className={styles.plate}>{copy.headlinePlate}</span>
            </h1>
            <p className={styles.lead}>{copy.lead}</p>
            {stores}
            <Image className={styles.heroMascot} src={`${ART}/mascote-apontando.svg`} alt="" width={240} height={240} />
          </div>
          <SignQuiz copy={copy.quiz} />
        </div>
      </section>

      <section className={styles.exam}>
        <h2>{copy.exam.title}</h2>
        <ul>
          {copy.exam.signs.map((sign) => (
            <li key={sign.number}>
              <span className={styles.roundSign}>{sign.number}</span>
              <i aria-hidden />
              {sign.label}
            </li>
          ))}
        </ul>
        <p>{copy.exam.text}</p>
        <p className={styles.source}>{copy.exam.source}</p>
      </section>

      <section className={styles.road}>
        <div className={styles.lane} aria-hidden>
          <svg className={styles.car} viewBox="0 0 40 74">
            <rect x="1" y="12" width="5" height="13" rx="2" fill="#111" />
            <rect x="34" y="12" width="5" height="13" rx="2" fill="#111" />
            <rect x="1" y="49" width="5" height="13" rx="2" fill="#111" />
            <rect x="34" y="49" width="5" height="13" rx="2" fill="#111" />
            <rect x="4" y="1" width="32" height="72" rx="11" fill="#f20d46" />
            <path d="M8 20h24l-3-9H11z" fill="#17324d" />
            <path d="M8 50h24l-3 10H11z" fill="#17324d" />
            <rect x="9" y="24" width="22" height="23" rx="4" fill="#d10a3b" />
            <path d="M8 70h7M25 70h7" stroke="#ffe9a8" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        {copy.road.map((stop) => (
          <article key={stop.image} className={styles.stop}>
            <Image src={`${ART}/${stop.image}.webp`} alt={stop.alt} width={540} height={960} loading="lazy" />
            <div>
              <h2 className={styles.plate}>{stop.plate}</h2>
              <p>{stop.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.plans}>
        <h2>{copy.plans.title}</h2>
        <div>
          <article>
            <h3>{copy.plans.free.title}</h3>
            <ul>{copy.plans.free.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className={styles.premium}>
            <h3>{copy.plans.premium.title}</h3>
            <ul>{copy.plans.premium.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>{copy.plans.premium.note}</p>
          </article>
        </div>
      </section>

      <section className={styles.closing}>
        <Image src={`${ART}/mascote-bandeira.svg`} alt="" width={260} height={260} />
        <div>
          <h2>
            {copy.closing.title} <span className={styles.plate}>{copy.closing.plate}</span>
          </h2>
          {stores}
        </div>
      </section>

      <section className={styles.sources}>
        <h2>{copy.sources.title}</h2>
        <p>{copy.sources.text}</p>
        <ul>
          {copy.sources.links.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
            </li>
          ))}
        </ul>
        <p>
          <Link href={localePath(locale, '/legal/direcao-facil')}>{copy.policy}</Link>
          {' · '}
          <Link href={localePath(locale, '/apps')}>{copy.allApps}</Link>
        </p>
      </section>
    </div>
  );
}
