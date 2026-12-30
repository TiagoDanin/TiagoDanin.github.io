'use client';

import Image from 'next/image';
import { useState } from 'react';

import { cn } from '@/lib/utils';

import styles from './direcao.module.css';

export interface QuizCopy {
  title: string;
  progress: string;
  right: string;
  wrong: string;
  answerLabel: string;
  next: string;
  finish: string;
  again: string;
  score: string;
  scoreText: string;
  questions: { sign: string; signAlt: string; title: string; options: string[]; answer: number; why: string }[];
}

const ART = '/images/apps/direcao-facil/landing';

function fill(template: string, n: number, total: number): string {
  return template.replace('{n}', String(n)).replace('{total}', String(total));
}

/** Three questions of the app, answered on the page, with the app's own reply. */
export function SignQuiz({ copy }: { copy: QuizCopy }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const total = copy.questions.length;
  const question = copy.questions[index];

  const pick = (option: number) => {
    if (picked !== null) return;
    setPicked(option);
    if (option === question.answer) setScore(score + 1);
  };

  const next = () => {
    setIndex(index + 1);
    setPicked(null);
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  if (!question) {
    return (
      <div className={cn(styles.quiz, styles.quizEnd)} role="status">
        <Image src={`${ART}/mascote-${score === total ? 'aprovado' : 'acertou'}.svg`} alt="" width={170} height={170} />
        <p className={styles.score}>{fill(copy.score, score, total)}</p>
        <p>{copy.scoreText}</p>
        <button type="button" className={styles.key} onClick={restart}>{copy.again}</button>
      </div>
    );
  }

  const isRight = picked === question.answer;

  return (
    <div className={styles.quiz}>
      <p className={styles.quizTitle}>
        {copy.title}
        <span>{fill(copy.progress, index + 1, total)}</span>
      </p>
      <Image key={question.sign} className={styles.quizSign} src={`${ART}/sign-${question.sign}.svg`} alt={question.signAlt} width={132} height={132} />
      <p className={styles.question}>{question.title}</p>
      <div className={styles.options}>
        {question.options.map((option, position) => (
          <button
            key={option}
            type="button"
            onClick={() => pick(position)}
            aria-disabled={picked !== null}
            data-state={picked === null ? undefined : position === question.answer ? 'right' : position === picked ? 'wrong' : 'off'}
          >
            <b>{'ABC'[position]}</b>
            {option}
          </button>
        ))}
      </div>
      <div role="status">
        {picked !== null && (
          <div className={styles.reply} data-right={isRight || undefined}>
            <Image src={`${ART}/mascote-${isRight ? 'acertou' : 'errou'}.svg`} alt="" width={76} height={76} />
            <div>
              <p className={styles.replyTitle}>{isRight ? copy.right : copy.wrong}</p>
              {!isRight && <p><strong>{copy.answerLabel}</strong> {question.options[question.answer]}</p>}
              <p>{question.why}</p>
            </div>
            <button type="button" className={styles.key} onClick={next}>{index + 1 === total ? copy.finish : copy.next}</button>
          </div>
        )}
      </div>
    </div>
  );
}
