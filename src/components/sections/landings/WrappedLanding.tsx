import Image from 'next/image';
import Link from 'next/link';

import { dancingScript, inter } from '@/fonts/landings';
import { localePath, type Locale } from '@/lib/i18n/locales';
import { cn } from '@/lib/utils';

import { Heart, StoryPlayer, type StoryPlayerProps, type StoryScenes } from './StoryPlayer';
import styles from './wrapped.module.css';

export interface WrappedCopy {
  name: string;
  headline: string;
  lead: string;
  playLabel: string;
  appStoreLabel: string;
  player: StoryPlayerProps['labels'];
  scenes: StoryScenes;
  privacy: { title: string; text: string; bubbles: string[]; results: { number: string; label: string }[] };
  never: { title: string; items: string[]; text: string };
  steps: { title: string; items: { title: string; text: string }[]; note: string };
  video: { title: string; text: string; alts: string[]; plans: { title: string; text: string }[] };
  closing: { script: string; title: string };
  legal: { policy: string; notice: string };
  allApps: string;
}

export interface LandingProps<Copy> {
  copy: Copy;
  locale: Locale;
  icon: string;
  playUrl: string;
  appStoreUrl?: string;
}

/** The landing page of Love Wrapped, coloured by the scenes of a story. */
export function WrappedLanding({ copy, locale, icon, playUrl, appStoreUrl }: LandingProps<WrappedCopy>) {
  const stores = (
    <div className={styles.stores}>
      <a href={playUrl} target="_blank" rel="noopener noreferrer">{copy.playLabel}</a>
      {appStoreUrl && <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">{copy.appStoreLabel}</a>}
    </div>
  );

  return (
    <div className={cn(styles.page, inter.variable, dancingScript.variable)}>
      <StoryPlayer scenes={copy.scenes} labels={copy.player}>
        <p className={styles.brand}>
          <Image src={icon} alt="" width={44} height={44} />
          {copy.name}
        </p>
        <h1>{copy.headline}</h1>
        <p className={styles.lead}>{copy.lead}</p>
        {stores}
      </StoryPlayer>

      <section className={styles.privacy}>
        <div className={styles.chat} aria-hidden>
          {copy.privacy.bubbles.map((bubble) => <p key={bubble}>{bubble}</p>)}
        </div>
        <div>
          <h2>{copy.privacy.title}</h2>
          <p>{copy.privacy.text}</p>
          <dl>
            {copy.privacy.results.map((result) => (
              <div key={result.label}>
                <dd>{result.number}</dd>
                <dt>{result.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.never}>
        <h2>{copy.never.title}</h2>
        <ul>
          {copy.never.items.map((item) => <li key={item}><s>{item}</s></li>)}
        </ul>
        <p>{copy.never.text}</p>
      </section>

      <section className={styles.steps}>
        <h2>{copy.steps.title}</h2>
        <ol>
          {copy.steps.items.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p>{copy.steps.note}</p>
      </section>

      <section className={styles.video}>
        <div className={styles.phones}>
          {['arrange', 'video'].map((screen, index) => (
            <Image
              key={screen}
              src={`/images/apps/wrapped-love-stories/landing/${screen}-${locale}.webp`}
              alt={copy.video.alts[index]}
              width={540}
              height={960}
              loading="lazy"
            />
          ))}
        </div>
        <div>
          <h2>{copy.video.title}</h2>
          <p>{copy.video.text}</p>
          {copy.video.plans.map((plan) => (
            <div key={plan.title} className={styles.plan}>
              <h3>{plan.title}</h3>
              <p>{plan.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <Heart className={styles.closingHeart} />
        <p className={styles.script}>{copy.closing.script}</p>
        <h2>{copy.closing.title}</h2>
        {stores}
        <p className={styles.legal}>
          {copy.legal.notice}{' '}
          <Link href={localePath(locale, '/legal/wrapped-love-stories')}>{copy.legal.policy}</Link>
          {' · '}
          <Link href={localePath(locale, '/apps')}>{copy.allApps}</Link>
        </p>
      </section>
    </div>
  );
}
