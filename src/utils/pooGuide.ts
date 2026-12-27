export const DOWNLOAD_URL = 'https://installyourfiles.com/1925339';

export type ProgrammingLanguage = 'java' | 'python' | 'php';
export type PillarKey = 'encapsulation' | 'heritage' | 'polymorphisme' | 'abstraction';

export interface GuideChapter {
  id: string;
  number: string;
  title: string;
  pages: string;
  duration: string;
  summary: string;
  lessons: string[];
  exercisePrompt: string;
  outcome: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface CodeExample {
  pillar: PillarKey;
  title: string;
  conceptSummary: string;
  takeaway: string;
  snippets: Record<ProgrammingLanguage, { filename: string; code: string }>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  levelLabel: string;
  recommendation: string;
  recommendedChapterIds: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const GUIDE_STATS = [
  { value: '148 pages', label: 'Cours structuré et illustré' },
  { value: '42 schémas', label: 'Diagrammes UML lisibles' },
  { value: '25 exercices', label: 'Énoncés et corrigés détaillés' },
  { value: '3 langages', label: 'Java, Python et PHP 8' },
];

export const CHAPTERS: GuideChapter[] = [
  {
    id: 'classes-objets',
    number: '01',
    title: 'Classes, Objets et Constructeurs',
    pages: 'Pages 6–34',
    duration: 'Lecture 45 min',
    summary:
      'Passer du code procédural à une modélisation claire par objets : attributs, méthodes, cycle de vie en mémoire et constructeurs propres.',
    lessons: [
      'Différence concrète entre une classe (plan) et une instance (objet)',
      'Déclaration des attributs, méthodes et référence courante (this / self)',
      'Constructeurs paramétrés, valeurs par défaut et initialisation sûre',
      'Relations simples : association, agrégation et composition en UML',
    ],
    exercisePrompt:
      'Modéliser une classe Etudiant et une classe Module pour calculer la moyenne pondérée d’un semestre sans variables globales.',
    outcome: 'Lire et écrire un premier diagramme UML puis le traduire directement en code.',
    imageSrc: '/src/assets/images/study_desk_uml_1798398434564.jpg',
    imageAlt: 'Carnet ouvert sur un bureau présentant des schémas UML dessinés à la main',
  },
  {
    id: 'encapsulation',
    number: '02',
    title: 'Encapsulation et Validation',
    pages: 'Pages 35–60',
    duration: 'Lecture 35 min',
    summary:
      'Protéger l’état interne de vos objets afin d’éviter les valeurs incohérentes et les bugs silencieux lors des modifications futures.',
    lessons: [
      'Niveaux de visibilité : public, protected et private expliqués sans jargon',
      'Getters, setters intelligents et invariants métier dans un CompteBancaire',
      'Objets immuables et réduction des effets de bord',
      'Gestion des erreurs par exceptions ciblées',
    ],
    exercisePrompt:
      'Sécuriser un portefeuille électronique pour interdire tout retrait supérieur au solde ou tout montant négatif.',
    outcome: 'Concevoir des objets fiables dont les données restent valides en toutes circonstances.',
  },
  {
    id: 'heritage',
    number: '03',
    title: 'Héritage et Hiérarchies UML',
    pages: 'Pages 61–88',
    duration: 'Lecture 40 min',
    summary:
      'Factoriser intelligemment les comportements communs tout en sachant quand privilégier la composition plutôt que l’héritage profond.',
    lessons: [
      'Relation « est-un » contre relation « a-un » (composition)',
      'Appel du constructeur parent avec super() / parent::__construct()',
      'Redéfinition de méthodes et limites des hiérarchies à plusieurs niveaux',
      'Traduction fidèle des flèches d’héritage UML',
    ],
    exercisePrompt:
      'Structurer une hiérarchie Employe, Developpeur et Manager avec calcul différencié des primes annuelles.',
    outcome: 'Réutiliser le code proprement sans créer de classes mères fragiles.',
  },
  {
    id: 'polymorphisme',
    number: '04',
    title: 'Polymorphisme et Interfaces',
    pages: 'Pages 89–118',
    duration: 'Lecture 45 min',
    summary:
      'Écrire du code extensible capable de traiter des objets variés à travers un même contrat commun, sans chaînes de conditions if/else.',
    lessons: [
      'Classes abstraites vs interfaces : comment trancher rapidement',
      'Dispatch dynamique et substitution dans une liste hétérogène',
      'Injection de dépendances simple dans un contrôleur ou service',
      'Remplacer un switch fragile par des classes polymorphiques',
    ],
    exercisePrompt:
      'Construire un module de paiement acceptant Carte, Virement et Especes derrière une même interface MethodePaiement.',
    outcome: 'Ajouter de nouvelles fonctionnalités sans modifier le code existant déjà testé.',
    imageSrc: '/src/assets/images/library_coding_setup_1798398435314.jpg',
    imageAlt: 'Étudiante travaillant sur des supports de cours de programmation imprimés devant son ordinateur portable',
  },
  {
    id: 'solid-patrons',
    number: '05',
    title: 'Principes SOLID & Patrons de Base',
    pages: 'Pages 119–148',
    duration: 'Lecture 50 min',
    summary:
      'Consolider votre architecture avec les cinq principes SOLID illustrés et trois design patterns incontournables en entretien technique.',
    lessons: [
      'Responsabilité unique (S) et principe Ouvert/Fermé (O) sur des cas réels',
      'Inversion de dépendance (D) pour tester vos classes facilement',
      'Patrons essentiels : Factory, Strategy et Observer expliqués pas à pas',
      'Grille de révision complète et 2 sujets d’examen blancs corrigés',
    ],
    exercisePrompt:
      'Refactoriser un script de génération de factures pour séparer calcul fiscal, export PDF et envoi par e-mail.',
    outcome: 'Présenter une architecture claire lors de vos projets de fin d’études ou entretiens.',
  },
];

export const PILLAR_LABELS: Record<PillarKey, string> = {
  encapsulation: 'Encapsulation',
  heritage: 'Héritage',
  polymorphisme: 'Polymorphisme',
  abstraction: 'Abstraction',
};

export const LANGUAGE_LABELS: Record<ProgrammingLanguage, string> = {
  java: 'Java',
  python: 'Python',
  php: 'PHP 8',
};

export const CODE_EXAMPLES: CodeExample[] = [
  {
    pillar: 'encapsulation',
    title: 'Protéger le solde d’un compte bancaire',
    conceptSummary:
      'L’attribut solde n’est jamais modifié directement depuis l’extérieur : toute opération passe par une méthode qui vérifie les règles métier.',
    takeaway: 'Extrait du chapitre 02 · pages 41–44',
    snippets: {
      java: {
        filename: 'CompteBancaire.java',
        code: `public class CompteBancaire {
    private double solde;

    public CompteBancaire(double depotInitial) {
        if (depotInitial < 0) {
            throw new IllegalArgumentException("Dépôt invalide");
        }
        this.solde = depotInitial;
    }

    public void retirer(double montant) {
        if (montant <= 0 || montant > this.solde) {
            throw new IllegalStateException("Retrait refusé");
        }
        this.solde -= montant;
    }

    public double getSolde() {
        return this.solde;
    }
}`,
      },
      python: {
        filename: 'compte_bancaire.py',
        code: `class CompteBancaire:
    def __init__(self, depot_initial: float) -> None:
        if depot_initial < 0:
            raise ValueError("Dépôt invalide")
        self._solde = depot_initial

    def retirer(self, montant: float) -> None:
        if montant <= 0 or montant > self._solde:
            raise ValueError("Retrait refusé")
        self._solde -= montant

    @property
    def solde(self) -> float:
        return self._solde`,
      },
      php: {
        filename: 'CompteBancaire.php',
        code: `<?php

class CompteBancaire
{
    public function __construct(private float $solde)
    {
        if ($solde < 0) {
            throw new InvalidArgumentException('Dépôt invalide');
        }
    }

    public function retirer(float $montant): void
    {
        if ($montant <= 0 || $montant > $this->solde) {
            throw new DomainException('Retrait refusé');
        }
        $this->solde -= $montant;
    }

    public function getSolde(): float
    {
        return $this->solde;
    }
}`,
      },
    },
  },
  {
    pillar: 'heritage',
    title: 'Spécialiser une hiérarchie d’employés',
    conceptSummary:
      'La classe Manager réutilise l’identité définie dans Employe tout en étendant le calcul de rémunération avec sa prime.',
    takeaway: 'Extrait du chapitre 03 · pages 69–72',
    snippets: {
      java: {
        filename: 'Manager.java',
        code: `public class Employe {
    protected final String nom;
    protected final double salaireBase;

    public Employe(String nom, double salaireBase) {
        this.nom = nom;
        this.salaireBase = salaireBase;
    }

    public double calculerSalaire() {
        return this.salaireBase;
    }
}

public class Manager extends Employe {
    private final double prime;

    public Manager(String nom, double salaireBase, double prime) {
        super(nom, salaireBase);
        this.prime = prime;
    }

    @Override
    public double calculerSalaire() {
        return super.calculerSalaire() + this.prime;
    }
}`,
      },
      python: {
        filename: 'manager.py',
        code: `class Employe:
    def __init__(self, nom: str, salaire_base: float) -> None:
        self.nom = nom
        self.salaire_base = salaire_base

    def calculer_salaire(self) -> float:
        return self.salaire_base


class Manager(Employe):
    def __init__(self, nom: str, salaire_base: float, prime: float) -> None:
        super().__init__(nom, salaire_base)
        self.prime = prime

    def calculer_salaire(self) -> float:
        return super().calculer_salaire() + self.prime`,
      },
      php: {
        filename: 'Manager.php',
        code: `<?php

class Employe
{
    public function __construct(
        protected string $nom,
        protected float $salaireBase
    ) {}

    public function calculerSalaire(): float
    {
        return $this->salaireBase;
    }
}

class Manager extends Employe
{
    public function __construct(
        string $nom,
        float $salaireBase,
        private float $prime
    ) {
        parent::__construct($nom, $salaireBase);
    }

    public function calculerSalaire(): float
    {
        return parent::calculerSalaire() + $this->prime;
    }
}`,
      },
    },
  },
  {
    pillar: 'polymorphisme',
    title: 'Encaisser plusieurs moyens de paiement',
    conceptSummary:
      'Le service de commande appelle payer() sans jamais tester le type réel du moyen de paiement reçu.',
    takeaway: 'Extrait du chapitre 04 · pages 97–101',
    snippets: {
      java: {
        filename: 'Paiement.java',
        code: `public interface MethodePaiement {
    String payer(double montant);
}

public class PaiementCarte implements MethodePaiement {
    public String payer(double montant) {
        return "Carte débitée : " + montant + " DH";
    }
}

public class PaiementEspeces implements MethodePaiement {
    public String payer(double montant) {
        return "Espèces reçues : " + montant + " DH";
    }
}

// Service indépendant de l'implémentation concrète
public void validerCommande(MethodePaiement methode, double total) {
    System.out.println(methode.payer(total));
}`,
      },
      python: {
        filename: 'paiement.py',
        code: `from typing import Protocol


class MethodePaiement(Protocol):
    def payer(self, montant: float) -> str: ...


class PaiementCarte:
    def payer(self, montant: float) -> str:
        return f"Carte débitée : {montant:.2f} DH"


class PaiementEspeces:
    def payer(self, montant: float) -> str:
        return f"Espèces reçues : {montant:.2f} DH"


def valider_commande(methode: MethodePaiement, total: float) -> None:
    print(methode.payer(total))`,
      },
      php: {
        filename: 'Paiement.php',
        code: `<?php

interface MethodePaiement
{
    public function payer(float $montant): string;
}

class PaiementCarte implements MethodePaiement
{
    public function payer(float $montant): string
    {
        return "Carte débitée : {$montant} DH";
    }
}

class PaiementEspeces implements MethodePaiement
{
    public function payer(float $montant): string
    {
        return "Espèces reçues : {$montant} DH";
    }
}

function validerCommande(MethodePaiement $methode, float $total): void
{
    echo $methode->payer($total);
}`,
      },
    },
  },
  {
    pillar: 'abstraction',
    title: 'Définir un contrat clair pour les notifications',
    conceptSummary:
      'L’interface masque les détails techniques d’envoi (SMTP, SMS, Push) pour exposer une seule opération lisible.',
    takeaway: 'Extrait du chapitre 05 · pages 127–130',
    snippets: {
      java: {
        filename: 'Notifier.java',
        code: `public abstract class CanalNotification {
    public void envoyerAvecJournal(String dest, String msg) {
        this.expedier(dest, msg);
        System.out.println("Log enregistré pour " + dest);
    }

    protected abstract void expedier(String dest, String msg);
}

public class NotificationEmail extends CanalNotification {
    @Override
    protected void expedier(String dest, String msg) {
        System.out.println("Email à " + dest + " : " + msg);
    }
}`,
      },
      python: {
        filename: 'notifier.py',
        code: `from abc import ABC, abstractmethod


class CanalNotification(ABC):
    def envoyer(self, dest: str, msg: str) -> None:
        self._expedier(dest, msg)
        print(f"Log enregistré pour {dest}")

    @abstractmethod
    def _expedier(self, dest: str, msg: str) -> None: ...


class NotificationEmail(CanalNotification):
    def _expedier(self, dest: str, msg: str) -> None:
        print(f"Email à {dest} : {msg}")`,
      },
      php: {
        filename: 'Notifier.php',
        code: `<?php

abstract class CanalNotification
{
    public function envoyer(string $dest, string $msg): void
    {
        $this->expedier($dest, $msg);
        echo "Log enregistré pour {$dest}";
    }

    abstract protected function expedier(
        string $dest,
        string $msg
    ): void;
}

class NotificationEmail extends CanalNotification
{
    protected function expedier(string $dest, string $msg): void
    {
        echo "Email à {$dest} : {$msg}";
    }
}`,
      },
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-encapsulation',
    prompt: 'Quel est le rôle principal de la visibilité private sur un attribut ?',
    options: [
      { id: 'a', label: 'Empêcher toute lecture ou écriture incontrôlée depuis l’extérieur de la classe' },
      { id: 'b', label: 'Rendre le programme automatiquement deux fois plus rapide' },
      { id: 'c', label: 'Supprimer le besoin d’écrire un constructeur' },
    ],
    correctOptionId: 'a',
    explanation:
      'L’encapsulation protège les invariants d’un objet en forçant les modifications à passer par des méthodes validées.',
  },
  {
    id: 'q2-heritage',
    prompt: 'Entre une classe Voiture et une classe Moteur, quelle relation modéliser en UML ?',
    options: [
      { id: 'a', label: 'Un héritage : Voiture hérite de Moteur' },
      { id: 'b', label: 'Une composition : Voiture contient un Moteur' },
      { id: 'c', label: 'Une interface commune sans attributs' },
    ],
    correctOptionId: 'b',
    explanation:
      'Une voiture n’est pas un moteur, elle possède un moteur : on privilégie la composition (« a-un »).',
  },
  {
    id: 'q3-polymorphisme',
    prompt: 'Pourquoi manipuler une liste de MethodePaiement plutôt que tester chaque type avec if/else ?',
    options: [
      { id: 'a', label: 'Pour éviter d’utiliser des fichiers séparés' },
      { id: 'b', label: 'Pour obliger chaque classe à hériter de Object uniquement' },
      { id: 'c', label: 'Pour ajouter un nouveau mode de paiement sans modifier le code appelant' },
    ],
    correctOptionId: 'c',
    explanation:
      'Le polymorphisme respecte le principe Ouvert/Fermé : le code client reste intact quand on ajoute une nouvelle classe conforme au contrat.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-level',
    question: 'Faut-il déjà maîtriser la programmation avant de lire ce PDF ?',
    answer:
      'Des bases simples suffisent : variables, boucles (for / while), conditions et fonctions. Toutes les notions orientées objet — des classes jusqu’aux principes SOLID — sont introduites progressivement avec des schémas UML.',
  },
  {
    id: 'faq-languages',
    question: 'Le guide convient-il pour un cours Java, Python ou PHP ?',
    answer:
      'Oui. Chaque pilier conceptuel est illustré avec des exemples parallèles en Java, Python et PHP 8 afin de comprendre le raisonnement objet indépendamment de la syntaxe.',
  },
  {
    id: 'faq-download',
    question: 'Comment se déroule le téléchargement via le lien du guide ?',
    answer:
      'Le bouton de téléchargement ouvre notre page partenaire sécurisée (installyourfiles.com). Une courte étape de vérification y est demandée pour débloquer l’accès direct au fichier PDF complet.',
  },
  {
    id: 'faq-corrections',
    question: 'Les 25 exercices sont-ils accompagnés de leurs corrigés ?',
    answer:
      'Oui. Chaque chapitre se termine par une série d’exercices progressifs suivis de corrigés commentés et des diagrammes UML correspondants pour vérifier votre démarche.',
  },
  {
    id: 'faq-print',
    question: 'Puis-je lire le PDF sur téléphone ou l’imprimer ?',
    answer:
      'Le document est mis en page au format A4 standard avec une typographie aérée et un contraste pensé pour la lecture sur ordinateur, tablette, smartphone ou sur papier.',
  },
];

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' && parsed.hostname === 'installyourfiles.com';
  } catch {
    return false;
  }
}

export function getChapterById(id: string): GuideChapter | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

export function getChaptersByIds(ids: string[]): GuideChapter[] {
  const uniqueIds = Array.from(new Set(ids));
  return uniqueIds
    .map((id) => getChapterById(id))
    .filter((chapter): chapter is GuideChapter => chapter !== undefined);
}

export function getCodeExampleByPillar(pillar: PillarKey): CodeExample {
  const found = CODE_EXAMPLES.find((example) => example.pillar === pillar);
  if (!found) {
    throw new Error(`Unknown pillar: ${pillar}`);
  }
  return found;
}

export function calculateQuizResult(answers: Record<string, string>): QuizResult {
  let score = 0;
  const missedIds: string[] = [];

  for (const question of QUIZ_QUESTIONS) {
    if (answers[question.id] === question.correctOptionId) {
      score += 1;
    } else {
      missedIds.push(question.id);
    }
  }

  const total = QUIZ_QUESTIONS.length;

  if (score === total) {
    return {
      score,
      total,
      levelLabel: 'Bases solides — prêt pour SOLID',
      recommendation:
        'Vous maîtrisez déjà l’essentiel des piliers POO. Concentrez-vous sur les chapitres 04 et 05 pour structurer vos projets avec les interfaces et les patrons de conception.',
      recommendedChapterIds: ['polymorphisme', 'solid-patrons'],
    };
  }

  const chapterMap: Record<string, string> = {
    'q1-encapsulation': 'encapsulation',
    'q2-heritage': 'heritage',
    'q3-polymorphisme': 'polymorphisme',
  };

  if (score === 0) {
    return {
      score,
      total,
      levelLabel: 'Départ structuré',
      recommendation:
        'Commencez dans l’ordre dès le chapitre 01 afin de bâtir des réflexes UML clairs avant d’aborder l’encapsulation et l’héritage.',
      recommendedChapterIds: ['classes-objets', 'encapsulation', 'heritage'],
    };
  }

  const recommended = missedIds
    .map((id) => chapterMap[id])
    .filter((id): id is string => Boolean(id));

  return {
    score,
    total,
    levelLabel: 'Niveau intermédiaire',
    recommendation:
      'Vos bases sont bien engagées. Les chapitres sélectionnés ci-dessous ciblent précisément les points à consolider dans le PDF.',
    recommendedChapterIds: recommended.length > 0 ? recommended : ['polymorphisme'],
  };
}
