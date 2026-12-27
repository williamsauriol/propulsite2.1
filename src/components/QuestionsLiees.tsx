import React from 'react';
import { Link } from 'react-router-dom';
import { QUESTIONS, lienQuestion } from '../constants/questionsData';

/**
 * Des liens vers les pages « une question, une réponse ».
 *
 * Sans eux, seule la page /questions menait à ces pages : Google les voyait
 * comme peu importantes et ne les indexait pas (27 décembre 2026).
 */
export default function QuestionsLiees({
  slugs,
  titre = 'Questions liées',
  className = 'mt-14',
}: {
  slugs: string[];
  titre?: string;
  className?: string;
}) {
  const questions = slugs
    .map((s) => QUESTIONS.find((q) => q.slug === s))
    .filter((q): q is (typeof QUESTIONS)[number] => Boolean(q));

  if (questions.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="text-xl font-bold text-white mb-6">{titre}</h2>
      <div
        className={`grid gap-4 ${questions.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
      >
        {questions.map((q) => (
          <Link
            key={q.slug}
            to={lienQuestion(q)}
            className="block p-5 rounded-2xl border border-white/12 hover:border-accent-blue/40 transition-colors min-h-[48px]"
          >
            <span className="text-white/80 leading-snug text-sm">{q.question}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
