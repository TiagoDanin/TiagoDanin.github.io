import type { CSSProperties } from 'react';
import { ExternalLink } from 'lucide-react';

import styles from './StoreLinks.module.css';

export interface StoreLinksProps {
  /** Google Play page. Always first in the markup; the CSS moves it. */
  playUrl: string;
  appStoreUrl?: string;
  /** Translated by the page. */
  playLabel: string;
  appStoreLabel: string;
  /** Fill of the highlighted button. */
  accentColor: string;
}

/**
 * The store buttons of an app page. The highlighted one, on the left, is the
 * store of the visitor's device: the root layout marks `<html data-store>`.
 */
export function StoreLinks({ playUrl, appStoreUrl, playLabel, appStoreLabel, accentColor }: StoreLinksProps) {
  return (
    <div className={styles.links} style={{ '--store-accent': accentColor } as CSSProperties}>
      <a href={playUrl} target="_blank" rel="noopener noreferrer">
        <ExternalLink aria-hidden />
        {playLabel}
      </a>
      {appStoreUrl && (
        <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink aria-hidden />
          {appStoreLabel}
        </a>
      )}
    </div>
  );
}
