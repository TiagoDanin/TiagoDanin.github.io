import Image from 'next/image';
import Link from 'next/link';

import { archivo, roboto } from '@/fonts/landings';
import { localePath } from '@/lib/i18n/locales';
import { cn } from '@/lib/utils';

import { ClashShelf, type ClashCopy } from './ClashShelf';
import type { LandingProps } from './WrappedLanding';
import styles from './skinda.module.css';

export interface SkindaCopy {
  name: string;
  headline: string;
  headlineMark: string;
  lead: string;
  playLabel: string;
  appStoreLabel: string;
  clash: ClashCopy;
  routine: { title: string; text: string; steps: { image: string; name: string }[] };
  screens: { image: string; title: string; mark: string; text: string; alt: string }[];
  screensNote: string;
  plans: {
    title: string;
    free: { title: string; items: string[] };
    paid: { title: string; items: string[]; note: string };
  };
  care: { title: string; items: string[] };
  closing: { title: string; mark: string };
  policy: string;
  allApps: string;
}

const ART = '/images/apps/skinda/landing';
const HERO_BOTTLES = ['cleanser', 'retinol', 'moisturizer', 'acid', 'sunscreen', 'vitamin-c', 'benzoyl'];

/** The landing page of Skinda: the bathroom shelf, put in order. */
export function SkindaLanding({ copy, locale, icon, playUrl, appStoreUrl }: LandingProps<SkindaCopy>) {
  const stores = (
    <div className={styles.stores}>
      <a href={playUrl} target="_blank" rel="noopener noreferrer">{copy.playLabel}</a>
      {appStoreUrl && <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">{copy.appStoreLabel}</a>}
    </div>
  );

  return (
    <div className={cn(styles.page, archivo.variable, roboto.variable)}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.brand}>
            <Image src={icon} alt="" width={44} height={44} />
            {copy.name}
          </p>
          <h1>
            {copy.headline} <mark>{copy.headlineMark}</mark>
          </h1>
          <p className={styles.lead}>{copy.lead}</p>
          {stores}
        </div>
        <div className={styles.heroShelf} aria-hidden>
          {HERO_BOTTLES.map((bottle, index) => (
            <Image key={bottle} src={`${ART}/${bottle}.webp`} alt="" width={288} height={400} style={{ animationDelay: `${index * 90}ms` }} />
          ))}
        </div>
      </section>

      <section className={styles.dark}>
        <ClashShelf copy={copy.clash} />
      </section>

      <section className={styles.routine}>
        <h2>{copy.routine.title}</h2>
        <p>{copy.routine.text}</p>
        <ol>
          {copy.routine.steps.map((step) => (
            <li key={step.image}>
              <Image src={`${ART}/${step.image}.webp`} alt="" width={288} height={400} loading="lazy" />
              <span>{step.name}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.screens}>
        {copy.screens.map((screen) => (
          <article key={screen.image}>
            <h2>
              {screen.title} <mark>{screen.mark}</mark>
            </h2>
            <p>{screen.text}</p>
            <Image src={`${ART}/${screen.image}-${locale}.webp`} alt={screen.alt} width={540} height={1173} loading="lazy" />
          </article>
        ))}
        <p className={styles.screensNote}>{copy.screensNote}</p>
      </section>

      <section className={styles.plans}>
        <h2>{copy.plans.title}</h2>
        <div>
          <h3>{copy.plans.free.title}</h3>
          <ul>{copy.plans.free.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3>{copy.plans.paid.title}</h3>
          <ul>{copy.plans.paid.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{copy.plans.paid.note}</p>
        </div>
      </section>

      <section className={styles.closing}>
        <Image src={`${ART}/drop.webp`} alt="" width={240} height={332} loading="lazy" />
        <div>
          <h2>
            {copy.closing.title} <mark>{copy.closing.mark}</mark>
          </h2>
          {stores}
        </div>
      </section>

      <section className={styles.care}>
        <h2>{copy.care.title}</h2>
        <ul>{copy.care.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <p>
          <Link href={localePath(locale, '/legal/skinda')}>{copy.policy}</Link>
          {' · '}
          <Link href={localePath(locale, '/apps')}>{copy.allApps}</Link>
        </p>
      </section>
    </div>
  );
}
