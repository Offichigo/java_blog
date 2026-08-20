/**
 * articlesSample — articles fictifs pour tester les composants SANS API.
 * Même forme que le JSON renvoyé par GET /articles (ArticleResponse côté Java).
 */
export const articlesSample = [
  {
    id: 1,
    titre: "Vendre son âme au diable avec l'IA",
    contenu:
      "Ce n’est plus de la fiction, c’est notre présent. Des chercheurs débauchés à coups de dizaines, parfois centaines de millions de dollars. Une technologie qui commence à dépasser ses propres créateurs. Et une humanité, trop lente et trop divisée, pour mesurer ce qu’elle est en train de libérer. L’historien Yuval Noah Harari parle d’une véritable boîte de Pandore. Non plus symbolique, mais bien réelle : celle de l’intelligence artificielle. Amid Faljaoui nous alerte ici même sur cette fuite en avant — une dynamique qui, à bien des égards, ressemble à un pacte avec le diable. extrait d'un article : https://www.rtbf.be/article/intelligence-artificielle-un-pacte-avec-le-diable-11576666 ",
    publie: true,
    date: "2026-02-10T10:00:00",
  },
  //   {
  //     id: 2,
  //     titre: "Brouillon en cours",
  //     contenu: "Cet article pourrait être non publié.",
  //     publie: false,
  //     date: "2026-02-12T14:30:00",
  //   },
  {
    id: 3,
    titre: "PostgreSQL et React",
    contenu: "Deux applis, un projet.",
    publie: true,
    date: "2026-02-15T09:00:00",
  },
];
