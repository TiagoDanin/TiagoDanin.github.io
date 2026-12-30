'use client';

import Image from 'next/image';
import { useState } from 'react';

import styles from './skinda.module.css';

export interface ClashCopy {
  title: string;
  titleMark: string;
  text: string;
  empty: string;
  tonight: string;
  nightA: string;
  nightB: string;
  again: string;
  products: { id: string; name: string }[];
  pairs: { ids: string[]; ok: boolean; title: string; text: string; fix?: string }[];
  note: string;
}

const ART = '/images/apps/skinda/landing';

/** Pick two bottles and get the warning the app gives, with its way out. */
export function ClashShelf({ copy }: { copy: ClashCopy }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [split, setSplit] = useState(false);

  const pair = copy.pairs.find(({ ids }) => picked.length === 2 && ids.every((id) => picked.includes(id)));

  const toggle = (id: string) => {
    setSplit(false);
    setPicked(picked.includes(id) ? picked.filter((other) => other !== id) : [...picked.slice(-1), id]);
  };

  const slot = (position: number) => {
    const product = copy.products.find(({ id }) => id === picked[position]);
    return product ? (
      <div key={product.id} className={styles.slotFull}>
        <Image src={`${ART}/${product.id}.webp`} alt="" width={144} height={200} />
        <p>{product.name}</p>
      </div>
    ) : (
      <div key={position} className={styles.slotEmpty}>{copy.empty}</div>
    );
  };

  return (
    <div className={styles.clash}>
      <div>
        <h2>
          {copy.title} <mark>{copy.titleMark}</mark>
        </h2>
        <p className={styles.clashText}>{copy.text}</p>
        <div className={styles.shelf}>
          {copy.products.map((product) => (
            <button key={product.id} type="button" aria-pressed={picked.includes(product.id)} onClick={() => toggle(product.id)}>
              <Image src={`${ART}/${product.id}.webp`} alt="" width={144} height={200} />
              <span>{product.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className={styles.nights} data-split={split || undefined}>
          {split ? (
            <>
              <div><h3>{copy.nightA}</h3>{slot(0)}</div>
              <div><h3>{copy.nightB}</h3>{slot(1)}</div>
            </>
          ) : (
            <div>
              <h3>{copy.tonight}</h3>
              {slot(0)}
              {slot(1)}
            </div>
          )}
        </div>
        <div role="status" className={styles.verdict}>
          {pair && !split && (
            <div data-ok={pair.ok || undefined}>
              <p><strong>{pair.title}</strong></p>
              <p>{pair.text}</p>
              {pair.fix && <button type="button" onClick={() => setSplit(true)}>{pair.fix}</button>}
            </div>
          )}
          {split && (
            <button type="button" className={styles.reset} onClick={() => { setPicked([]); setSplit(false); }}>{copy.again}</button>
          )}
        </div>
        <p className={styles.clashNote}>{copy.note}</p>
      </div>
    </div>
  );
}
