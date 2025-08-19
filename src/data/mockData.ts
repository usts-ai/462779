export interface AppelOffre {
  id: string;
  titre: string;
  description: string;
  datePublication: string;
  dateCloture: string;
  competencesRequises: string[];
  motsCles: string[];
  budget: string;
  statut: 'Nouveau' | 'En analyse' | 'Résumé généré' | 'Complet';
}

export interface StatistiquesAnalyse {
  totalDocumentsAnalyses: number;
  documentsCeMois: number;
  tauxReussite: number;
  tempsAnalyseMoyen: number;
  economieTemps: number;
}

export const appelsOffres: AppelOffre[] = [
  {
    id: 'AO-2025-001',
    titre: 'Développement d\'une plateforme collaborative pour le secteur public',
    description: 'Création d\'une plateforme permettant aux organismes publics de collaborer sur des projets communs avec partage de ressources et suivi en temps réel.',
    datePublication: '2025-08-01',
    dateCloture: '2025-09-15',
    competencesRequises: ['Développement web', 'UX/UI', 'Sécurité', 'Cloud computing'],
    motsCles: ['Collaboration', 'Service public', 'Numérique', 'Innovation'],
    budget: '120 000 € - 150 000 €',
    statut: 'En analyse'
  },
  {
    id: 'AO-2025-002',
    titre: 'Solution d\'intelligence artificielle pour l\'analyse de données environnementales',
    description: 'Mise en place d\'un système d\'IA capable d\'analyser et d\'interpréter les données environnementales pour aider à la prise de décision.',
    datePublication: '2025-07-15',
    dateCloture: '2025-08-30',
    competencesRequises: ['Intelligence artificielle', 'Data science', 'Développement durable', 'Big data'],
    motsCles: ['Environnement', 'IA', 'Data', 'Développement durable'],
    budget: '180 000 € - 220 000 €',
    statut: 'Résumé généré'
  },
  {
    id: 'AO-2025-003',
    titre: 'Refonte du système d\'information hospitalier',
    description: 'Modernisation complète du système d\'information d\'un centre hospitalier régional avec intégration de nouvelles fonctionnalités.',
    datePublication: '2025-08-10',
    dateCloture: '2025-10-20',
    competencesRequises: ['Architecture SI', 'Santé', 'Sécurité des données', 'Interopérabilité'],
    motsCles: ['Santé', 'Hôpital', 'Système d\'information', 'Modernisation'],
    budget: '250 000 € - 300 000 €',
    statut: 'Nouveau'
  },
  {
    id: 'AO-2025-004',
    titre: 'Plateforme de formation en ligne pour les métiers techniques',
    description: 'Développement d\'une plateforme e-learning spécialisée dans les métiers techniques avec parcours personnalisés et suivi des compétences.',
    datePublication: '2025-07-25',
    dateCloture: '2025-09-05',
    competencesRequises: ['E-learning', 'Développement web', 'Pédagogie numérique', 'UX/UI'],
    motsCles: ['Formation', 'E-learning', 'Métiers techniques', 'Compétences'],
    budget: '140 000 € - 170 000 €',
    statut: 'Complet'
  },
  {
    id: 'AO-2025-005',
    titre: 'Solution de gestion intégrée pour PME industrielles',
    description: 'Mise en place d\'une solution ERP adaptée aux besoins spécifiques des PME du secteur industriel avec modules de production, stock et CRM.',
    datePublication: '2025-08-05',
    dateCloture: '2025-09-25',
    competencesRequises: ['ERP', 'Industrie', 'Développement logiciel', 'Intégration'],
    motsCles: ['ERP', 'PME', 'Industrie', 'Gestion intégrée'],
    budget: '160 000 € - 190 000 €',
    statut: 'En analyse'
  }
];

export const statistiques: StatistiquesAnalyse = {
  totalDocumentsAnalyses: 487,
  documentsCeMois: 42,
  tauxReussite: 94.7,
  tempsAnalyseMoyen: 3.2, // en minutes
  economieTemps: 85 // pourcentage
};

export const donneesGraphique = {
  performanceParMois: {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août'],
    datasets: [
      {
        label: 'Documents analysés',
        data: [32, 45, 51, 59, 68, 82, 108, 42],
        backgroundColor: 'rgba(64, 224, 208, 0.5)',
        borderColor: 'rgba(64, 224, 208, 1)',
        borderWidth: 2
      }
    ]
  },
  tauxReussiteParType: {
    labels: ['Appels d\'offres publics', 'Appels d\'offres privés', 'Demandes de partenariat', 'Consultations'],
    datasets: [
      {
        data: [97, 94, 91, 88],
        backgroundColor: [
          'rgba(75, 192, 192, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(153, 102, 255, 0.7)',
          'rgba(255, 205, 86, 0.7)'
        ],
        borderWidth: 1
      }
    ]
  },
  competencesIdentifiees: {
    labels: ['IA', 'Développement', 'Cloud', 'Sécurité', 'UX/UI', 'Data'],
    datasets: [
      {
        label: 'Fréquence (%)',
        data: [78, 65, 59, 81, 45, 72],
        backgroundColor: 'rgba(123, 31, 162, 0.5)',
        borderColor: 'rgba(123, 31, 162, 1)',
        borderWidth: 2,
        borderRadius: 5
      }
    ]
  }
};
