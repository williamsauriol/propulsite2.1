import React from 'react';
import { Link } from 'react-router-dom';

/**
 * L'avis sous chaque formulaire.
 *
 * La Loi 25 demande de dire, AU MOMENT de la collecte : à quoi servent les
 * renseignements, qui les reçoit, qu'ils peuvent sortir du Québec, et les
 * droits de la personne. Tout nouveau formulaire doit porter ce bloc.
 *
 * Le lien ouvre un nouvel onglet : lire la politique ne doit pas vider le
 * formulaire.
 */
export default function AvisFormulaire({ className = '' }: { className?: string }) {
  return (
    <p className={`text-white/55 text-xs leading-relaxed ${className}`}>
      Vos réponses servent à vous répondre et à préparer votre soumission. Elles
      nous arrivent par FormSubmit et Gmail, et peuvent être gardées hors du
      Québec. Vous pouvez les consulter, les faire corriger ou retirer votre
      accord en tout temps.{' '}
      <Link
        to="/legal#confidentialite"
        target="_blank"
        className="text-accent-blue underline underline-offset-2"
      >
        Politique de confidentialité
      </Link>
    </p>
  );
}
