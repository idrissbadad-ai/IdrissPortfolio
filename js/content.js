/*
  ============================================================
  CONTENU DU PORTFOLIO — C'EST LE SEUL FICHIER À MODIFIER
  ============================================================
  Le design (HTML/CSS) est terminé. Pour mettre à jour le site,
  modifie uniquement les valeurs ci-dessous. Pas besoin de
  toucher au HTML, au CSS ou au reste du JS.

  Conseils :
  - Laisse les guillemets " " autour de chaque texte.
  - Une virgule sépare chaque élément d'une liste { }, { }.
  - Ne supprime pas les accolades { } ni les crochets [ ].
*/

// Catégories utilisées pour ranger les réalisations professionnelles.
// L'ordre ici définit l'ordre d'affichage sur le site.
const PROJECT_CATEGORIES = [
  { key: "1ere-annee", label: "1ère année" },
  { key: "stage-1ere-annee", label: "Stage — 1ère année" },
  { key: "2eme-annee", label: "2ème année" },
  { key: "stage-2eme-annee", label: "Stage — 2ème année" }
];

// Les 6 compétences du Bloc 1 : elles servent de boutons de filtre sur la page des réalisations.
// "mot" = mot-clé retrouvé dans l'intitulé des compétences de chaque réalisation (sans accents).
const COMPETENCES = [
  { key: "patrimoine", code: "B1.1", label: "Gérer le patrimoine informatique",                              mot: "patrimoine" },
  { key: "incidents",  code: "B1.2", label: "Répondre aux incidents et aux demandes d’assistance et d’évolution", mot: "incidents" },
  { key: "presence",   code: "B1.3", label: "Développer la présence en ligne de l’organisation",             mot: "presence en ligne" },
  { key: "projet",     code: "B1.4", label: "Travailler en mode projet",                                     mot: "mode projet" },
  { key: "service",    code: "B1.5", label: "Mettre à disposition des utilisateurs un service informatique", mot: "mettre a disposition" },
  { key: "pro",        code: "B1.6", label: "Organiser son développement professionnel",                     mot: "developpement professionnel" }
];

const CONTENT = {

  // ----------------------------------------------------------
  // 1. PROFIL — remplace par tes infos (celles de ton CV)
  // ----------------------------------------------------------
  profile: {
    firstName: "Idriss",
    lastName: "Badad",
    role: "Étudiant en 2ème année de BTS SIO — option SLAM",
    email: "idriss.badad@campus-la-chataigneraie.org",
    // Laisse vide "" si tu n'as pas de lien, sinon mets l'URL complète
    linkedin: "https://www.linkedin.com/in/idriss-badad-56aaa73a0/",
    github: "https://github.com/idrissbadad-ai",
    // Chemin vers ta photo. Dépose le fichier dans le dossier assets/
    // puis remplace ce chemin, ex: "assets/photo.jpg"
    photo: "",
    aboutText: "Je me spécialise dans le développement d'applications web. Lors de mon stage au Département de la Seine-Maritime, j'ai développé une application de suivi de tablettes avec SvelteKit et MongoDB, en me formant seul au framework dès la première semaine. J'ai aussi réalisé des projets en PHP/Symfony et avec SQL Server. Je réalise aussi une veille technologique sur le NoSQL et j'ai passé les certifications PIX et RGPD."
  },
    infosPersonnelles: [
  { label: "Passions", value: "Sport · Manga · Informatique" },
  { label: "Ambition", value: "Data Engineer" },
  { label: "Localisation", value: "Seine-Maritime (76)" },
  { label: "Permis", value: "Permis B" }
  ],

  stages: {
    "1ere-annee": {
      label: "1ère année",
      lieu: "Département de la Seine-Maritime — Service Innovation et Développement (SID), Rouen",
      periode: "Du 25 mai au 26 juin 2026",
      image: "assets/1ere/Stage/departemenr.jpeg",

      intro: "Le Département de la Seine-Maritime est une collectivité territoriale normande, notamment chargée de l’action sociale, des collèges et des routes départementales. J’ai effectué mon stage au Service Innovation et Développement (SID), qui développe les logiciels du Département et assure leur maintien en conditions opérationnelles.",

      probleme: "Existant : le suivi des tablettes prêtées aux collégiens se faisait sur papier, ce qui le rendait complexe et peu sécurisé. Besoin : le prestataire chargé de leur distribution voulait un outil centralisé pour suivre l’avancement de son travail, par établissement et par classe.",

      solution: "Sujet du stage : développer une application web qui importe les données des collégiens et des tablettes à partir de fichiers CSV, permet de changer le statut de chaque tablette (préparée / non préparée) et affiche l’avancement par établissement et par classe.",

      parties: [

        // ---------- 1. L'ENTREPRISE ----------
        {
          title: "Présentation de l’entreprise",
          intro: "Le Département de la Seine-Maritime est une administration publique générale : il rend des services gratuits, ou presque, à tous les habitants du territoire. Ses usagers sont les collégiens, les personnes âgées, les personnes en situation de handicap, les communes, les agents du Département, les hôpitaux, les transports et le tourisme.",
          points: [
            {
              title: "Structure",
              text: "Organisation hiérarchico-fonctionnelle : l’information descend du haut vers le bas et chaque agent a un responsable spécialisé dans son domaine, comme souvent dans le service public."
            },
            {
              title: "Mon service : le SID",
              text: "Le Service Innovation et Développement développe et met en place les logiciels du Département, et les maintient en conditions opérationnelles."
            },
            {
              title: "Les autres services informatiques",
              text: "Le Service Application Départementale (SAD) et le Service Infrastructure Numérique et Production (SINP), qui s’occupe des systèmes et des réseaux."
            }
          ],
          items: [
            {
              image: "assets/1ere/Stage/organigramme.png",
              caption: "Organigramme général du Département de la Seine-Maritime."
            }
          ]
        },
        // ---------- MISSIONS RÉALISÉES ----------
        {
          title: "Mes missions pendant le stage",
          intro: "Voici l’ensemble des missions qui m’ont été confiées, dans l’ordre où je les ai réalisées. Chacune est détaillée plus bas, avec les preuves.",
          points: [
            { title: "1. Me former à SvelteKit", text: "Autoformation avec le tutoriel officiel dès la première semaine, car le framework n’avait jamais été utilisé dans le service." },
            { title: "2. Concevoir les maquettes", text: "Maquettes Balsamiq des 3 pages attendues (connexion, vue d’ensemble, gestion), validées avec mon tuteur et le prestataire." },
            { title: "3. Modéliser et créer la base de données", text: "Modèle conceptuel de données, puis base MongoDB « gestion-tablettes » avec import d’un CSV de test d’environ 16 000 enregistrements." },
            { title: "4. Développer l’application", text: "Connexion à la base, page de vue d’ensemble (avancement par établissement et par classe), tableau de gestion et filtres de recherche." },
            { title: "5. Suivre et présenter le projet", text: "Suivi des tâches avec Redmine et présentation d’un PowerPoint aux prestataires pour exposer notre idée de l’application." }
          ]
        },
        // ---------- 2. ORGANISATION ET BESOINS ----------
        {
          title: "Organisation et suivi du projet",
          intro: "Mon tuteur me transmettait principalement les tâches via Microsoft Teams, qui m’envoyait une notification sur mon poste. Teams me servait aussi à poser mes questions et à lui transmettre mes réalisations. Il m’a ensuite fait découvrir Redmine, un outil de gestion de projet : chaque tâche a un descriptif et une date limite, ce qui m’aide à savoir ce qui est prioritaire. Redmine permet aussi de suivre les anomalies et l’avancement grâce à un système de tickets.",
          items: [
            {
              image: "assets/1ere/Stage/tableau_bord.png",
              text: "Suivre un projet avec Redmine : tâches, échéances et avancement.",
              caption: "Tableau de bord Redmine utilisé pour suivre les tâches confiées par mon tuteur.",
              competences: [
                "B1.4 — Travailler en mode projet",
                "B1.2 — Répondre aux incidents et aux demandes d’assistance et d’évolution"
              ]
            },
            {
              image: "assets/1ere/Stage/Teams.png",
              text: "Communiquer avec l’équipe grâce à Microsoft Teams.",
              caption: "Espace Microsoft Teams utilisé pour recevoir les tâches et échanger sur le projet.",
              competences: ["B1.4 — Travailler en mode projet"]
            }
          ]
        },
        {
          title: "Besoins du projet",
          intro: "Pour bien comprendre les besoins du prestataire, nous avons organisé une réunion en visioconférence sur Teams avant de commencer.",
          points: [
            {
              title: "Alimenter la base",
              text: "La base de données doit être remplie à partir d’un fichier CSV contenant les informations de chaque collégien (nom, prénom, classe, etc.)."
            },
            {
              title: "Importer les tablettes",
              text: "Le prestataire importe ensuite, avec un bouton « Importer » sur le site, les fichiers CSV des tablettes attribuées à chaque élève."
            },
            {
              title: "Préparer et suivre",
              text: "Pour chaque élève, le prestataire passe la tablette en « préparée » et suit l’avancement de son travail."
            },
            {
              title: "Respecter le format imposé",
              text: "Le prestataire impose une structure précise pour les fichiers CSV. J’ai étudié ce cahier des charges pour que les données s’intègrent correctement dans MongoDB."
            }
          ]
        },

        // ---------- 3. ENVIRONNEMENT ET CONCEPTION ----------
        {
          title: "Environnement technologique",
          intro: "J’ai développé le projet sur une machine virtuelle Windows dédiée, à l’accès sécurisé par double authentification, avec l’éditeur VSCodium. Mon tuteur m’a confié SvelteKit, un framework encore jamais utilisé dans le service : je m’y suis formé en autonomie dès la première semaine grâce au tutoriel interactif officiel de Svelte.",
          items: [
            {
              title: "Machine virtuelle Windows sécurisée",
              image: "assets/1ere/Stage/install_VM.png",
              caption: "Machine virtuelle Windows dédiée au projet, isolée pour des raisons de sécurité."
            },
            {
              title: "SvelteKit : mon autoformation",
              image: "assets/1ere/Stage/note.png",
              caption: "Notes prises pendant mon autoformation à SvelteKit : réactivité, routage par fichiers et composants réutilisables.",
              competences: ["B1.6 — Organiser son développement professionnel"]
            },
            {
              title: "MongoDB et MongoDB Compass",
              images: ["assets/1ere/Stage/pack_compass.png"],
              caption: "MongoDB, une base de données NoSQL orientée documents, et son interface graphique MongoDB Compass : une mise en pratique de ma veille technologique sur le NoSQL.",
              competences: ["B1.6 — Organiser son développement professionnel"]
            },
            // Pour ajouter un outil : copie un bloc ci-dessous, mets ta capture dans assets/1ere/Stage/ et enlève les //
            // {
            //   title: "ESLint : vérification du code",
            //   image: "assets/1ere/Stage/eslint.png",
            //   caption: "Erreurs et code inutilisé signalés dans mes composants Svelte.",
            //   competences: ["B1.6 — Organiser son développement professionnel"]
            // },
            // {
            //   title: "Error Lens : erreurs affichées sur la ligne",
            //   image: "assets/1ere/Stage/error_lens.png",
            //   caption: "Message d’erreur affiché directement en bout de ligne dans VS Code.",
            //   competences: ["B1.6 — Organiser son développement professionnel"]
            // }
          ]
        },
        {
          title: "Conception",
          intro: "Avant de coder, j’ai réalisé sur Balsamiq les maquettes des 3 pages attendues par le prestataire (connexion, vue d’ensemble et gestion), ainsi qu’un MCD pour structurer les données. Cette étape a permis de valider l’interface avec mon tuteur et le prestataire avant le développement.",
          points: [
            {
              title: "Page de connexion",
              text: "Elle permet aux techniciens de s’authentifier de manière sécurisée et garantit la traçabilité des actions faites sur chaque tablette. Cette interface a été développée par un tiers."
            },
            {
              title: "Page de vue d’ensemble",
              text: "C’est une page de complétion : elle sert de point de repère pour suivre l’état d’avancement de la préparation des tablettes."
            },
            {
              title: "Page de gestion",
              text: "Elle permet de filtrer les données selon des critères d’identification de l’élève. Le technicien valide la préparation de la tablette avec une case à cocher dans le tableau."
            }
          ],
          items: [
            {
              images: [
                "assets/1ere/Stage/maquette_connexion.png",
                "assets/1ere/Stage/maquette_vue_ensemble.png",
                "assets/1ere/Stage/maquette_gestion.png"
              ],
              caption: "Maquettes des pages de connexion, de vue d’ensemble et de gestion (filtrage des élèves et préparation des tablettes).",
              competences: ["B1.4 — Travailler en mode projet"]
            },
            {
              image: "assets/1ere/Stage/IBA_MCD.png",
              caption: "Modèle Conceptuel de Données (MCD) de l’application.",
              competences: ["B1.4 — Travailler en mode projet"]
            }
          ]
        },
        {
          title: "Structure du projet",
          intro: "J’ai organisé le dossier src selon les exigences de SvelteKit, en séparant les responsabilités pour faciliter la maintenance du code.",
          items: [
            {
              image: "assets/1ere/Stage/structure_src.png",
              caption: "Arborescence du dossier src du projet SvelteKit.",
              explication: [
                "Le dossier src est le cœur de l’application. Il se divise en deux parties : lib et routes.",
                "Le dossier lib contient les éléments réutilisables : il centralise la logique métier et les outils communs (server, services, types).",
                "Le dossier routes correspond aux pages et aux endpoints. SvelteKit utilise un routage basé sur les fichiers : un dossier est une page (completion, gestion) ou une route (api).",
                "Les fichiers +layout.server.ts et +page.server.ts contiennent la logique exécutée côté serveur."
              ],
              competences: ["B1.6 — Organiser son développement professionnel"]
            },
            {
              image: "assets/1ere/Stage/completion_dossier.png",
              caption: "Dossier « completion », créé avec le système de routage de SvelteKit.",
              explication: [
                "Le dossier completion correspond à la page : grâce au routage par fichiers, SvelteKit en fait une page de l’application.",
                "+page.server.ts contient la logique côté serveur : la requête qui calcule les indicateurs.",
                "+page.svelte et style.css s’occupent de l’affichage : ils transforment les chiffres bruts en une interface simple et lisible."
              ],
              competences: ["B1.6 — Organiser son développement professionnel"]
            },
            {
              image: "assets/1ere/Stage/gestion_dossier.png",
              caption: "Dossier « gestion » : composants, export, page principale et feuilles de style.",
              explication: [
                "Le dossier export contient server.ts, qui génère un fichier CSV à partir du tableau. Les fonctions d’export sont isolées du reste de la logique, ce qui rend le projet plus structuré.",
                "Le dossier components regroupe des composants indépendants et réutilisables : AlertBanner (messages d’erreur ou d’information), ElevesTables (affichage des élèves sous forme de tableau), filtrage (filtres de recherche), PageActions (boutons et actions de la page) et PaginationControls (navigation entre les pages de résultats).",
                "+page.svelte est la page principale du module : j’y organise l’interface, j’y intègre les composants et j’y mets la logique d’affichage et d’interaction.",
                "style.css contient les styles principaux (couleurs, polices, marges) et style.additions.css les personnalisations (ajustements de mise en page, animations)."
              ],
              competences: ["B1.6 — Organiser son développement professionnel"]
            }
          ]
        },

        // ---------- 4. BASE DE DONNÉES ----------
        {
          title: "Base de données",
          intro: "J’ai créé la base MongoDB « gestion-tablettes » pour assurer la persistance des données : elles sont sauvegardées de façon permanente et ne disparaissent pas quand l’application ou la connexion est fermée. Elle contient la collection « eleves ». Sur MongoDB, une collection ressemble à une table classique, mais en plus souple : chaque document représente un collégien avec les informations de sa tablette, ce qui évite les jointures du modèle relationnel.",
          items: [
            {
              images: [ "assets/1ere/Stage/BD_test.png", "assets/1ere/Stage/BD_Nosql.png" ],
              caption: "Import dans MongoDB Compass d’un fichier CSV de test contenant environ 16 000 enregistrements simulés.",
              explication: [
                "Le fichier de test a été créé par un collègue du service. Un deuxième fichier, celui des tablettes, s’importe ensuite avec l’application : ses données sont ajoutées aux documents qui ont le même identifiant Apple.",
                "Je l’ai importé avec MongoDB Compass, qui crée automatiquement les documents à partir d’un fichier CSV ou JSON.",
                "J’ai ajouté des lignes jusqu’à obtenir environ 16 000 enregistrements, le nombre approximatif de collégiens concernés, pour tester les performances de l’import à grande échelle avant la mise en production.",
                "Les vraies données devaient être intégrées fin août, avec l’annuaire. Les fichiers auront la même structure que ceux de test."
              ]
            },
            {
              images: ["assets/1ere/Stage/BD_document.png"],
              caption: "Contenu d’un document de la collection « eleves » : informations de l’élève et tableau « appareilsAssocies » avec sa tablette.",
              explication: [
                "Un document regroupe deux catégories d’informations. La première concerne l’élève : prénom, nom, classe, niveau, collège, Apple ID.",
                "La seconde est un tableau d’objets nommé « appareilsAssocies ». Il contient les données de la tablette attribuée : numéro de série, nom de l’appareil, statut de préparation (prepareeOuiNon), etc.",
                "Dans une base relationnelle, ces informations seraient réparties dans plusieurs tables reliées par des jointures. Avec MongoDB, je les imbrique dans un seul document.",
                "Avantages : un schéma flexible, que je peux adapter selon les besoins, et toutes les informations utiles se lisent en une seule requête, ce qui améliore les performances en lecture."
              ]
            }
          ]
        },

        // ---------- 5. DÉVELOPPEMENT ----------
        {
          title: "Développement",
          intro: "À partir des maquettes validées, j’ai développé l’application avec SvelteKit : connexion à la base de données, affichage des données dans un tableau et ajout de filtres.",
          items: [
            {
              image: "assets/1ere/Stage/connexion_bdd.png",
              caption: "Code de connexion à la base de données MongoDB.",
              explication: [
                "J’importe MongoClient et le type Db depuis le paquet « mongodb », qui permet à mon application de communiquer avec la base.",
                "Je crée le client avec l’adresse du serveur MongoDB local (localhost, port 27017) et je prépare une variable db pour garder la connexion.",
                "La fonction connectDB() vérifie d’abord si la connexion existe déjà (if (!db)). Si ce n’est pas le cas, elle se connecte avec client.connect() et sélectionne la base.",
                "Grâce à cette vérification, la connexion n’est créée qu’une seule fois puis réutilisée par toutes les pages, au lieu d’en ouvrir une nouvelle à chaque requête.",
                "La fonction renvoie la base (return db) et affiche un message dans la console pour confirmer la connexion."
              ],
              competences: ["B1.5 — Mettre à disposition des utilisateurs un service informatique"]
            },
            {
              image: "assets/1ere/Stage/liaison_bdd_tableau.png",
              caption: "Code côté serveur qui prépare les données de chaque élève pour le tableau de gestion.",
              explication: [
                "Pour chaque élève récupéré dans la base, je construis un objet propre avec seulement les informations dont le tableau a besoin.",
                "L’identifiant MongoDB (_id) est converti en texte avec toString(), car l’objet d’origine ne peut pas être envoyé tel quel à la page.",
                "Pour chaque champ, je prévois une valeur par défaut avec « || » : par exemple « Non défini » si le mot de passe est absent, ou une chaîne vide si le nom manque. Ainsi une donnée incomplète ne fait pas planter la page.",
                "estPrepare vérifie d’abord que l’élève a bien une tablette (appareil). Si oui, il reprend son statut de préparation, avec false par défaut. Sinon, il renvoie false.",
                "aUneTablette vaut true quand l’élève a un appareil associé. Le tableau s’en sert pour savoir s’il doit afficher la case à cocher."
              ],
              competences: ["B1.5 — Mettre à disposition des utilisateurs un service informatique"]
            },
            {
              images: ["assets/1ere/Stage/creation_filtres.png", "assets/1ere/Stage/resultat_filtres.png"],
              caption: "Code et résultat de la zone de filtres, qui facilite la recherche et la gestion des tablettes.",
              explication: [
                "Le bloc <svelte:head> définit le titre de l’onglet du navigateur, puis la page s’organise dans un conteneur avec le titre « Gestion des Tablettes ».",
                "Le composant AlertBanner affiche les messages d’erreur ou d’information à partir des variables message et typeMessage.",
                "Le composant PageActions contient le bouton d’import. Quand l’utilisateur choisit un fichier CSV, l’événement csvSelected déclenche la fonction handleCSV, qui importe les données.",
                "Le composant Filtrage reçoit la liste de tous les élèves, ainsi que celles des collèges et des classes sans doublons, pour remplir les choix du filtre.",
                "Les liens bind: relient chaque champ du filtre (numéro de série, prénom, nom, établissement, classe) à l’objet filtres de la page : dès que l’utilisateur tape ou choisit une valeur, la page est mise à jour automatiquement.",
                "À chaque saisie ou changement, la fonction gererSaisieFiltre est appelée : elle met à jour la liste d’élèves affichée dans le tableau."
              ],
              competences: ["B1.5 — Mettre à disposition des utilisateurs un service informatique"]
            }
          ]
        },
        {
          title: "Page de vue d’ensemble",
          intro: "Cette page d’accueil sert de tableau de bord : elle affiche l’avancement de la préparation des tablettes avec des pourcentages calculés par établissement et par classe. Les techniciens voient tout de suite les établissements qui ont encore besoin d’une intervention, et chaque classe et chaque établissement est cliquable pour ouvrir la page de détails.",
          items: [
            {
              image: "assets/1ere/Stage/completion_aggregation.png",
              caption: "Requête d’agrégation MongoDB qui calcule l’avancement par collège et par classe.",
              explication: [
                "Une requête d’agrégation permet de calculer les indicateurs directement dans la base de données.",
                "$group regroupe les données par collège, pour assembler les classes à l’intérieur.",
                "$sum additionne le nombre total de tablettes (totalCollege) et celles déjà préparées (prepareesCollege) de chaque collège.",
                "$push construit la liste des classes du collège, avec pour chacune son nom, son total et son nombre de tablettes préparées.",
                "Le pourcentage est calculé dans la requête : tablettes préparées divisées par le total (avec $divide), multipliées par 100 (avec $multiply), puis arrondies à une décimale avec $round.",
                "La page reçoit donc directement des résultats prêts à afficher."
              ],
              competences: ["B1.3 — Développer la présence en ligne de l’organisation"]
            },
            {
              image: "assets/1ere/Stage/completion_resultat.png",
              caption: "Résultat : la page « Niveau de complétion » avec le total de tablettes préparées et le pourcentage par collège et par classe.",
              competences: ["B1.3 — Développer la présence en ligne de l’organisation"]
            }
          ]
        },
        {
          title: "Page de gestion",
          intro: "Pour respecter la maquette validée par le prestataire, la page est organisée en deux parties : un tableau avec les informations utiles des collégiens, et une barre de filtres pour trier les données selon un ou plusieurs critères. J’ai regroupé tous les fichiers de cette page dans un dossier « gestion ».",
          items: [
            {
              image: "assets/1ere/Stage/gestion_resultat.png",
              caption: "Page de gestion finale : barre de recherche multicritères et tableau dynamique.",
              explication: [
                "Par rapport à la maquette, j’ai ajouté une barre de recherche multicritères : nom, prénom, classe, collège et numéro de série.",
                "Les résultats s’affichent dans un tableau dynamique avec l’Apple ID de l’élève, le mot de passe de la tablette, le numéro de tablette (numéro TAB), les éventuelles anomalies et le statut de préparation (préparée ou non préparée).",
                "Le technicien valide la préparation directement dans le tableau avec une case à cocher."
              ],
              competences: ["B1.3 — Développer la présence en ligne de l’organisation"]
            }
          ]
        },

        // ---------- 6. RÉSULTATS ET COMPÉTENCES ----------
        {
          title: "Résultats",
          intro: "Après mon stage, les équipes du Département ont poursuivi et amélioré le projet. Mon tuteur m’a transmis quelques captures qui montrent son évolution.",
          items: [
            {
              images: ["assets/1ere/Stage/app_vue_avant.png", "assets/1ere/Stage/resultat_vue_apres.png"],
              compare: true,
              labels: ["Fin de mon stage", "Résultat final après mise en production"],
              caption: "Page de vue d’ensemble : pourcentage de tablettes préparées par établissement et par classe.",
              competences: ["B1.5 — Mettre à disposition des utilisateurs un service informatique"]
            },
            {
              images: ["assets/1ere/Stage/app_gestion.png", "assets/1ere/Stage/resultat_gestion_apres.png"],
              compare: true,
              labels: ["Fin de mon stage", "Résultat final après mise en production"],
              caption: "Page de gestion des tablettes : de ma version à la version mise en production.",
              competences: ["B1.5 — Mettre à disposition des utilisateurs un service informatique"]
            }
          ]
        },
                {
          title: "Compétences du Bloc 1 mises en œuvre",
          points: [
            {
              title: "B1.2 — Répondre aux incidents et aux demandes d’assistance et d’évolution",
              text: "Collecter, suivre et orienter des demandes : avec Redmine, j’ai découpé mon travail en tâches, suivi mes priorités et respecté les dates limites."
            },
            {
              title: "B1.4 — Travailler en mode projet",
              text: "Analyser les objectifs et les modalités d’organisation d’un projet : j’ai analysé le besoin des techniciens et conçu la maquette sur Balsamiq, validée avec mon tuteur et les prestataires avant de coder."
            },
            {
              title: "B1.6 — Organiser son développement professionnel",
              text: "Mettre en place son environnement d’apprentissage personnel : j’ai appris SvelteKit seul avec le tutoriel officiel et mes notes, puis MongoDB, deux technologies nouvelles pour moi. Mon thème de veille sur le NoSQL m’a aidé à comprendre ce choix de base de données."
            }
          ]
        }
      ],

      competencesComplementaires: [
        {
          text: "Travailler en mode projet : présentation d’un PowerPoint aux prestataires pour leur exposer notre idée de l’application.",
          image: "assets/1ere/Stage/PPW_1.png"
        }
      ],

      conclusion: [
        "Une vision concrète du travail en équipe de développement.",
        "Des bases solides sur SvelteKit et MongoDB, sur une application complète née d’un besoin réel.",
        "Une vraie autonomie : sur un framework nouveau pour le service, j’ai résolu mes problèmes seul grâce à la documentation.",
        "Un intérêt confirmé pour le développement web.",
        { text: "Un point plus difficile : le manque d’accompagnement en général. J’ai dû me débrouiller seul, ce qui a été formateur mais assez compliqué.", negatif: true }
      ]
    },

    "2eme-annee": {
      label: "2ème année",
      lieu: "Stage à venir",
      periode: "",
      image: "",
      intro: "",
      probleme: "",
      solution: "",
      parties: [],
      competencesComplementaires: [],
      conclusion: ""
    }
  },

  // ----------------------------------------------------------
  // 2. FORMATIONS — de la plus récente à la plus ancienne
  // ----------------------------------------------------------
  formations: [
    {
      periode: "2025 – 2027",
      etablissement: "Lycée la Chataigneraie",
      lieu: "76240 Le Mesnil-Esnard",
      diplome: "BTS SIO (Services Informatiques aux Organisations)",
      detail: "Spécialité SLAM (Solutions Logicielles et Applications Métiers)"
    },
    {
      periode: "2025",
      etablissement: "Lycée Gallée",
      lieu: "76520 Franqueville-Saint-Pierre",
      diplome: "Baccalauréat général, spécialités Littérature Anglaise et Histoire Géopolitique",
      detail: "Mention Assez Bien"
    }
  ],

  // ----------------------------------------------------------
  // 3. EXPÉRIENCES PROFESSIONNELLES — de la plus récente à la plus ancienne
  // ----------------------------------------------------------
  experiences: [
    {
      poste: "Employé polyvalent",
      entreprise: "Intermarché",
      periode: "Septembre 2026 - Aujourd'hui",
      description: "Sens de l’organisation et du service client"
    },
    {
      poste: "Stage de 1ère année - BTS SIO",
      entreprise : "Hôtel du Département de la Seine-Maritime",
      periode: "Mai 2026 - Juin 2026",
      description: "Service Innovation et Développement : application web de suivi de la préparation des tablettes des collégiens (SvelteKit, MongoDB), de la maquette Balsamiq jusqu'à la mise en ligne sur GitHub."
    },
    {
      poste: "Employé Polyvalent",
      entreprise: "Kebab",
      periode: "Juillet 2024 – Août 2024",
      description: "Gestion du stress et du travail en équipe."
    },
    {
      poste: "Vendeur Polyvalent",
      entreprise: "Boutique de prêt-à-porter",
      periode: "Novembre 2023 – Janvier 2024", // renseigne les dates exactes
      description: "Autonomie et sens des responsabilités." // renseigne les missions réalisées
    }
  ],

  // ----------------------------------------------------------
  // 4. COMPÉTENCES TECHNIQUES — organisées par catégorie
  // ----------------------------------------------------------
skillCategories: [
  {
    category: "Développement web",
    items: ["HTML", "CSS", "PHP", "Symfony", "SvelteKit"]
  },
  {
    category: "Langages de programmation",
    items: ["C#", "Python", "Java", "PowerShell", "MS-DOS"]
  },
  {
    category: "Bases de données",
    items: ["MySQL","SQL Server","SQL","NoSQL","MongoDB", "MongoDB Compass"]
  },
  {
    category: "Systèmes, virtualisation et infrastructure",
    items: ["Installation, configuration et sécurisation de systèmes","VMware","VirtualBox","Gestion d'un parc informatique (inventaire, déploiement)"]
  },
  {
    category: "Certifications",
    items: [
      { name: "RGPD", link: "realisation-detail.html?id=certifications-rgpd" },
      { name: "PIX", link: "realisation-detail.html?id=certifications-pix" }
    ]
  },
  {
    category: "Outils et conception",
    items: ["Rider","VS Code","Balsamiq","Redmine","Git / GitHub"]
  }
],
  // ----------------------------------------------------------
  // 5. VIE ASSOCIATIVE
  // ----------------------------------------------------------
  vieAssociative: {
    organisation: "AFEV — Association de la Fondation Étudiante pour la Ville (Rouen)",
    role: "Tuteur bénévole",
    periode: "Octobre 2025 - Juillet 2026",
    missions: [
      "Accompagnement individuel de jeunes afin de lutter contre l'isolement social.",
      "Mise en place d'activités visant à renforcer la confiance en soi et l'autonomie.",
      "Contribution à la réduction des inégalités sociales et éducatives."
    ]
  },

  // ----------------------------------------------------------
  // 6. PROJETS — un objet { } par projet, ajoute-en autant que besoin
  // Pour relier une sous-compétence à une preuve, ajoute "competences" à la capture :
  //   { image: "...", caption: "...", competences: ["B1.5 — Déployer un service"] }
  // ----------------------------------------------------------
  projects: [
    {
      title: "Développement de mon portfolio",
      categorie: "1ere-annee", // valeurs possibles : "1ere-annee", "2eme-annee", "stage-1ere-annee", "stage-2eme-annee"
      context: "Projet Professionnel",
      sousCompetencesEncadre: true, // affiche aussi les sous-compétences dans l'encadré "Compétences mobilisées"
      competences: ["Mettre à disposition des utilisateurs un service informatique : Déployer un service", "Organiser son développement professionnel : Gérer son identité professionnelle"],
      description: "J'ai développé ce portfolio pour présenter mon profil, mon parcours et mes réalisations aux recruteurs et au jury. Il me permet de choisir l'image professionnelle que je montre en ligne. Son code est sur GitHub et le site est déployé avec Render.",
      gallery: [
        // "section" ajoute un titre de séparation avant l'étape, et "intro" explique le contexte
        { section: { code: "B1.6", titre: "Gérer son identité professionnelle", intro: "En tant qu'étudiant en BTS SIO, je dois pouvoir me présenter à des recruteurs, à des tuteurs de stage et au jury. Un CV résume mon parcours, mais il ne montre pas mes projets. J'avais donc besoin d'un espace en ligne où je choisis ce que je montre de moi et comment je le présente. C'est le rôle de ce portfolio." }, image: "assets/1ere/Projets/1/Site_wix.png", caption: "Étape 1 — Choisir l'outil : j'avais essayé de concevoir mon site sur Wix, mais les limites techniques des modules de base m'ont rendu la tâche difficile. J'ai donc basculé sur une IA pour avoir plus de liberté de création." },
        { image: "assets/1ere/Projets/1/Profil_accueil.png", caption: "Étape 2 — Me présenter : dès l'accueil, on voit mon profil, mon option SLAM et mon ambition de devenir Data Engineer." },
        { image: "assets/1ere/Projets/1/Parcours.png", caption: "Étape 3 — Valoriser mon parcours : je présente mes expériences, dont mon stage de 1ère année, avec ce que chacune m'a apporté. Mes formations, mes compétences techniques et mon engagement associatif figurent aussi sur la page." },
        { image: "assets/1ere/Projets/1/Page_realisations.png", caption: "Étape 4 — Prouver mes compétences : chaque compétence est reliée à une réalisation, dont la page de détail montre les captures qui servent de preuves." },
        { image: "assets/1ere/Projets/1/Liens_contact.png", caption: "Étape 5 — Relier mes profils : mon portfolio renvoie vers mon LinkedIn, mon GitHub et mon adresse mail scolaire. Un recruteur peut ainsi me retrouver et me contacter facilement." },
        { section: { code: "B1.5", titre: "Déployer un service", intro: "Mon portfolio doit être accessible en ligne, à tout moment, pour les recruteurs et le jury. Je l'avais d'abord publié avec GitHub Pages. J'ai ensuite choisi Render, une plateforme dédiée au déploiement, pour configurer moi-même le service et suivre chaque mise en ligne dans les logs." }, image: "assets/1ere/Projets/1/GitHub_code.png", caption: "Étape 1 — Préparer le code sur GitHub : le code de mon portfolio est versionné sur GitHub, avec le fichier index.html à la racine du dépôt. C'est ce code que Render utilise : à chaque push sur la branche main, il récupère les fichiers et met le site à jour." },
        { image: "assets/1ere/Projets/1/Render_configuration.png", caption: "Étape 2 — Configurer le déploiement : j'ai créé un site statique sur Render, car mon portfolio est fait uniquement de HTML, de CSS et de JavaScript. Render publie la branche main de mon dépôt GitHub. Je n'ai pas mis de commande de build, car il n'y a rien à compiler. Le dossier publié est « . », la racine du dépôt, où se trouve index.html." },
        { image: "assets/1ere/Projets/1/Render_logs.png", caption: "Étape 3 — Lancer et suivre le déploiement : dans les logs, Render clone mon dépôt, prend le dernier commit de la branche main, envoie les fichiers, puis affiche « Your site is live ». Le déploiement a réussi en 7,5 secondes." },
        { image: "assets/1ere/Projets/1/Render_en_ligne.png", caption: "Étape 4 — Vérifier la mise en ligne : le service a le statut « Live » et mon portfolio est accessible à tous à l'adresse https://idrissportfolio.onrender.com." }
      ],
      // Blocs "En résumé" affichés à la fin de la page de détail (un par sous-compétence)
      resume: [
        {
          code: "B1.6",
          sousCompetence: "Gérer son identité professionnelle",
          points: [
            "Public : les recruteurs, les tuteurs de stage et le jury.",
            "Contenu : mon profil, mon parcours et mes réalisations, avec des preuves.",
            "Liens : mon LinkedIn et mon GitHub sont accessibles depuis le site."
          ]
        },
        {
          code: "B1.5",
          sousCompetence: "Déployer un service",
          points: [
            "Outil : Render, une plateforme d'hébergement reliée à mon dépôt GitHub.",
            "Configuration : un site statique, publié depuis la branche main, sans étape de build.",
            "Mise à jour : chaque push sur main est publié automatiquement.",
            "Résultat : le site est en ligne sur https://idrissportfolio.onrender.com."
          ]
        }
      ]
    },
    {
      title: "Développement de mon site Cybernews",
      categorie: "1ere-annee",
      context: "Projet de BTS",
      sousCompetencesEncadre: true,
      competences: ["Organiser son développement professionnel : Mettre en place son environnement d'apprentissage personnel"],
      description: "J'ai développé en PHP un site qui regroupe des actualités sur le numérique en Europe, comme le cloud et la cybersécurité. Ce projet m'a permis d'apprendre à gérer une base de données avec phpMyAdmin.",
      link: "",
      image: "",
      gallery: [
        { section: { code: "B1.6", titre: "Mettre en place son environnement d'apprentissage personnel", intro: "Pour apprendre à gérer une base de données, j'avais besoin d'un outil simple à utiliser sur mon ordinateur. J'ai choisi phpMyAdmin, fourni avec WampServer. Il permet de créer des tables, de les configurer et de tester des requêtes SQL depuis le navigateur. Je m'en suis servi pour construire la base de données de Cybernews." }, image: "assets/1ere/Projets/2/Wamp_demarrage.png", caption: "Étape 1 — Lancer l'environnement : j'ai installé WampServer sur mon ordinateur. Au démarrage, il lance les services nécessaires pour travailler en local, dont le serveur de base de données MySQL." },
        { image: "assets/1ere/Projets/2/phpMyAdmin_connexion.png", caption: "Étape 2 — Accéder à phpMyAdmin : je me connecte depuis le navigateur en choisissant le serveur MySQL. phpMyAdmin est l'interface qui me permet de gérer mes bases de données." },
        { image: "assets/1ere/Projets/2/phpMyAdmin_structure_news.png", caption: "Étape 3 — Configurer la table « news » : j'ai choisi un type adapté à chaque colonne, par exemple « date » pour la date et « text » pour le résumé. La clé primaire Id_News est en AUTO_INCREMENT : chaque actualité reçoit automatiquement un numéro unique." },
        { image: "assets/1ere/Projets/2/phpMyAdmin_requete_resultat.png", caption: "Étape 4 — Tester une requête SQL : la requête relie les tables « news » et « categorie » avec INNER JOIN. Le résultat affiche le titre, la catégorie et la date des actualités, de la plus récente à la plus ancienne." },
        { image: "assets/1ere/Projets/2/Résultat_cybernews.png", caption: "Étape 5 — Utiliser la base dans mon site : Cybernews affiche les actualités enregistrées dans la table « news », classées selon la table « categorie »." }
      ],
      resume: [
        {
          code: "B1.6",
          sousCompetence: "Mettre en place son environnement d'apprentissage personnel",
          points: [
            "Outil : phpMyAdmin, installé en local avec WampServer.",
            "Configuration : une table « news » avec des types adaptés et une clé primaire automatique.",
            "Pratique : écrire et tester des requêtes SQL, comme une jointure entre deux tables."
          ]
        }
      ]
    },
    {
      title: "Création d'un Linkedin",
      categorie: "1ere-annee",
      context: "Projet de BTS",
      sousCompetencesEncadre: true,
      competences: ["Organiser son développement professionnel : Gérer son identité professionnelle"],
      description: "J'ai créé un profil LinkedIn pour me faire connaître auprès des entreprises et développer mon réseau professionnel.",
      link: "https://www.linkedin.com/in/idriss-badad-56aaa73a0/",
      image: "",
      gallery: [
        { section: { code: "B1.6", titre: "Gérer son identité professionnelle", intro: "Pour trouver un stage et préparer mon avenir professionnel, je dois être visible auprès des entreprises. LinkedIn est un réseau social professionnel, où un recruteur peut consulter mon profil et me contacter. J'y ai donc créé un profil, en choisissant les informations que je veux montrer." }, image: "assets/1ere/Projets/8/Profil_a_jour.png", caption: "Étape 1 — Créer mon profil : j'ai mis une photo sobre, mon nom et un titre qui indique ma formation, le BTS SIO option SLAM, et mes domaines, le développement web et les bases de données. J'ai aussi indiqué que je suis à l'écoute de nouvelles opportunités. Un recruteur comprend ainsi tout de suite qui je suis." },
        { image: "assets/1ere/Projets/8/AFEV.png", caption: "Étape 2 — Partager mon actualité : j'ai publié un message sur mon bénévolat à l'AFEV. Cela montre mon engagement et complète mon parcours scolaire." }
      ],
      resume: [
        {
          code: "B1.6",
          sousCompetence: "Gérer son identité professionnelle",
          points: [
            "Outil : LinkedIn, un réseau social professionnel.",
            "Réseau : 259 relations au moment de la capture."
          ]
        }
      ]
    },
    {
      title: "Gestion et administration des utilisateurs",
      categorie: "1ere-annee",
      context: "Projet de BTS",
      competences: ["Gérer le patrimoine informatique : Mettre en place et vérifier les niveaux d'habilitation associés à un service", "Répondre aux incidents et aux demandes d’assistance et d’évolution : Traiter des demandes concernant les services réseau et système, applicatifs"],
      description: "J'ai réalisé un TP sur la création et la gestion des utilisateurs sur Windows, de différentes manières.",
      link: "",
      image: "assets/Admin.jpeg",
      gallery: [
        { image: "assets/1ere/Projets/Creation_user.png", caption: "Invite de commande : Création d'un utilisateur via l'invite de commande Windows." },
        { image: "assets/1ere/Projets/Gestion_user.png", caption: "Invite de commande : Création d'un groupe afin d'y insérer les utilisateurs qui y correspondent." },
        { image: "assets/1ere/Projets/Gestion_user2.png", caption: "Invite de commande : Insertion des utilisateurs dans le groupe dédié." }
      ]
    },
    {
      title: "Installation et paramétrage d'outils de développement",
      categorie: "1ere-annee",
      context: "Projet de BTS",
      competences: ["Organiser son développement professionnel : Mettre en place son environnement d’apprentissage personnel"],
      description: "J'ai installé des outils de développement au fur et à mesure de mon BTS et à travers mes stages.",
      link: "",
      image: "assets/1ere/Projets/4/Outils_dev.jpg",
      gallery: [
        { image: "assets/1ere/Projets/4/VS.jpeg", caption: "Permet d'afficher les erreurs directement sur la ligne concernée." },
        { image: "assets/1ere/Projets/4/ErrorLens_VS.png", caption: "Permet d'afficher les erreurs directement sur la ligne concernée." },
        { image: "assets/1ere/Projets/4/Erreur_VS.png", caption: "Exemple en pratique." }
      ]
    },
    {
      title: "Certifications PIX",
      categorie: "certification",
      context: "Projet Professionnel",
      competences: [],
      description: "J'ai passé les épreuves PIX.",
      link: "",
      image: "assets/PIX.png",
      galleryStyle: "compact",
      gallery: [
        { image: "assets/Images-venir.png", caption: "Certification BTS" },
        { image: "assets/Certifications/Certif2_PIX.png", caption: "Certification Collège" },
        { image: "assets/Certifications/Certif1_PIX.png", caption: "Certification Lycée" }
      ]
    },
    {
      title: "Certifications RGPD",
      categorie: "certification",
      context: "Projet Professionnel",
      competences: [],
      description: "J'ai suivi les modules de L'Atelier RGPD, la formation en ligne de la CNIL. Chaque module réussi donne une attestation de suivi.",
      link: "",
      image: "assets/Certifications/Certif_RGPD.jpg",
      galleryStyle: "compact",
      gallery: [
        { image: "assets/Certifications/Certificat_1.jpg", caption: "Certification module 1" },
        { image: "assets/Certifications/Certificat_1,5.jpg", caption: "Certification module 2" },
        { image: "assets/Certifications/Certificat_2.jpg", caption: "Certification module 3" },
        { image: "assets/Certifications/Certificat_3.jpg", caption: "Certification module 4" },
        { image: "assets/Certifications/Certificat_4.jpg", caption: "Certification module 5" }
      ]
    },
    {
      title: "Veille Technologique",
      categorie: "1ere-annee",
      context: "Projet de BTS",
      competences: ["Organiser son développement professionnel : Mettre en œuvre des outils et stratégies de veille informationnelle"],
      description: "Depuis mars 2026, je réalise une veille technologique sur le NoSQL. Je collecte l'information avec plusieurs outils, tous présentés sur ma page Veille : alertes, flux RSS, newsletters et surveillance de pages web. Je sélectionne ensuite les articles selon deux axes, puis je les résume sur mon portfolio. Cette veille m'a aidé à comprendre MongoDB, que j'ai utilisé pendant mon stage de 1ère année.",
      link: "",
      image: "",
      gallery: [
        { image: "assets/1ere/Projets/7/Axes_veille.png", caption: "Étape 1 — Cadrer le sujet : je suis le NoSQL selon deux axes, les évolutions et innovations d'un côté, la sécurité, les performances et les usages de l'autre." },
        { image: "assets/1ere/Projets/7/Google_Alerte.png", caption: "Étape 2 — Collecter : parmi tous les outils que j'utilise, voici en exemple l'un des deux dont je me sers le plus souvent. Google Alertes me signale les nouveaux contenus publiés sur trois mots-clés, « Redis », « MongoDB » et « NoSQL »." },
        { image: "assets/1ere/Projets/7/Feedly.png", caption: "Étape 3 — Regrouper et trier : Feedly est l'autre outil que j'utilise le plus souvent. Un dossier NoSQL y rassemble des sources comme InfoQ et le blog de MongoDB, ce qui me permet de repérer les articles liés à mes deux axes." },
        { image: "assets/1ere/Projets/7/News.png", caption: "Exemple d'article repéré : il explique le recul de l'engouement pour le NoSQL et comment choisir entre NoSQL et PostgreSQL." },
        { image: "assets/1ere/Projets/7/Synthese_articles.png", caption: "Étape 4 — Synthétiser et partager : sur ma page Veille, chaque article retenu a une date, une source, un résumé et l'axe auquel il correspond." },
        { image: "assets/1ere/Stage/BD_document.png", caption: "Étape 5 — Utiliser : pendant mon stage de 1ère année, ma veille m'a aidé à comprendre MongoDB. Ce document regroupe un élève et sa tablette, sans jointure (données de test)." }
      ],
      // Bloc "En résumé" affiché à la fin de la page de détail
      resume: {
        code: "B1.6",
        sousCompetence: "Mettre en œuvre des outils et stratégies de veille informationnelle",
        points: [
          "Sujet : le NoSQL, suivi depuis mars 2026 selon deux axes.",
          "Outils : plusieurs outils de veille, dont Google Alertes et Feedly, ceux que j'utilise le plus souvent.",
          "Stratégie : sélectionner les articles liés à mes axes, puis les résumer avec leur date et leur source.",
          "Partage : les articles retenus sont publiés sur la page Veille de mon portfolio.",
          "Résultat : cette veille m'a aidé à comprendre MongoDB, utilisé pendant mon stage de 1ère année."
        ]
      }
    },
    {
      title: "Développement d'un site web de gestion d'annonces avec Symfony",
      categorie: "2eme-annee",
      context: "Projet de BTS",
      competences: ["Développer la présence en ligne de l'organisation : Participer à l'évolution d'un site Web exploitant les données de l'organisation", "Organiser son développement professionnel : Mettre en place son environnement d’apprentissage personnel"],
      description: "J'ai développé avec le framework PHP Symfony un site web de gestion d'annonces.",
      link: "",
      image: "assets/Images-venir.png",
      gallery: []
    },
    {
      title: "Mise en place d'un serveur de sauvegarde TrueNAS",
      categorie: "2eme-annee",
      context: "Projet de BTS",
      sousCompetencesEncadre: true,
      competences: ["Gérer le patrimoine informatique : Gérer des sauvegardes", "Gérer le patrimoine informatique : Mettre en place et vérifier les niveaux d'habilitation associés à un service"],
      description: "J'ai installé et configuré un serveur TrueNAS dans une machine virtuelle, pour sauvegarder chaque jour les fichiers d'un poste client Ubuntu.",
      link: "",
      image: "",
      gallery: [
        { section: { code: "B1.1", titre: "Gérer des sauvegardes", intro: "Dans le scénario de ce TP, une petite entreprise veut centraliser les sauvegardes quotidiennes de ses postes pour éviter de perdre ses données. J'ai répondu à ce besoin avec TrueNAS, un système qui transforme une machine en serveur de stockage accessible par le réseau (NAS)." }, image: "assets/2eme/TrueNAS/Stockage_miroir.png", caption: "Étape 1 — Préparer le stockage : j'ai regroupé deux disques de 20 Go en miroir (RAID 1). Les données sont écrites sur les deux disques : si l'un tombe en panne, elles restent disponibles sur l'autre." },
        { image: "assets/2eme/TrueNAS/Partage_monte.png", caption: "Étape 2 — Relier le poste client au serveur : j'ai créé un partage réseau SMB sur TrueNAS, puis je l'ai monté sur Ubuntu. Le montage a d'abord échoué, et j'ai résolu le problème en changeant le mot de passe de l'utilisateur. La commande df confirme que le partage est accessible." },
        { image: "assets/2eme/TrueNAS/Tache_18h.png", caption: "Étape 3 — Automatiser la sauvegarde : j'ai programmé une tâche avec cron. Chaque jour à 18h, la commande rsync copie le dossier du client vers le serveur, sans intervention." },
        { image: "assets/2eme/TrueNAS/Verification_sauvegarde.png", caption: "Étape 4 — Vérifier la sauvegarde : pour tester sans attendre 18h, j'ai programmé la tâche à 15h53, puis je l'ai remise à 18h. Le fichier fichier2.txt est bien arrivé sur le serveur, sans que je lance la copie moi-même." },
        { section: { code: "B1.1", titre: "Mettre en place et vérifier les niveaux d'habilitation associés à un service", intro: "Les sauvegardes contiennent les données de l'entreprise : tout le monde ne doit pas pouvoir les modifier. J'ai donc créé un compte réservé à la sauvegarde, avec des droits donnés par groupe." }, image: "assets/2eme/TrueNAS/Groupe_utilisateur.png", caption: "Étape 1 — Créer le groupe et l'utilisateur : j'ai créé le groupe « backupgroup », puis j'y ai ajouté l'utilisateur « backupus ». Avec un groupe, je règle les droits une seule fois, puis j'ajoute ou je retire des utilisateurs." },
        { image: "assets/2eme/TrueNAS/Droits_groupe.png", caption: "Étape 2 — Donner les droits : sur le dossier de sauvegarde, le groupe « backupgroup » peut lire, écrire et exécuter. Les autres utilisateurs n'ont pas le droit d'écrire." },
        { image: "assets/2eme/TrueNAS/Verification_acces.png", caption: "Étape 3 — Vérifier l'accès : j'ai créé un fichier test.txt depuis le poste client. Il apparaît sur le serveur avec « backupus » comme propriétaire : l'utilisateur a donc bien le droit d'écrire dans le dossier." }
      ],
      resume: [
        {
          code: "B1.1",
          sousCompetence: "Gérer des sauvegardes",
          points: [
            "Outils : TrueNAS, rsync et cron.",
            "Sauvegarde : une copie automatique chaque jour à 18h, testée.",
            "Protection : deux disques en miroir contre la panne d'un disque."
          ]
        },
        {
          code: "B1.1",
          sousCompetence: "Mettre en place et vérifier les niveaux d'habilitation associés à un service",
          points: [
            "Droits : donnés à un groupe, et non à chaque utilisateur.",
            "Vérification : un fichier créé depuis le client avec le compte de sauvegarde."
          ]
        }
      ]
    },
    {
      title: "Prise en main et montée en compétences sur le framework Svelte",
      categorie: "stage-1ere-annee",
      context: "Projet Professionnel",
      competences: ["Organiser son développement professionnel : Mettre en place son environnement d’apprentissage personnel"],
      description: "SvelteKit n’avait encore jamais été utilisé dans le service. Je me suis formé en autonomie dès la première semaine avec le tutoriel interactif officiel de Svelte, en prenant des notes sur la réactivité, le routage par fichiers et les composants réutilisables, avant de les appliquer à l’application.",
      link: "",
      image: "",
      gallery: [
        { image: "assets/1ere/Stage/note.png", caption: "Notes prises pendant mon autoformation à SvelteKit : réactivité, routage par fichiers et composants réutilisables." }
      ]
    },
    {
      title: "Conception et réalisation de maquettes d’interface utilisateur",
      categorie: "stage-1ere-annee",
      context: "Projet Professionnel",
      competences: ["Travailler en mode projet : Analyser les objectifs et les modalités d’organisation d’un projet", "Organiser son développement professionnel : Mettre en place son environnement d’apprentissage personnel"],
      description: "Avant de coder, j’ai réalisé sur Balsamiq les maquettes des 3 pages attendues par le prestataire : connexion, vue d’ensemble et gestion. Elles ont été présentées au prestataire et validées avec mon tuteur avant le développement.",
      link: "",
      image: "",
      gallery: [
        { image: "assets/1ere/Stage/maquette_connexion.png", caption: "Maquette de la page de connexion." },
        { image: "assets/1ere/Stage/maquette_vue_ensemble.png", caption: "Maquette de la page de vue d’ensemble : niveau de complétion par établissement et par classe." },
        { image: "assets/1ere/Stage/maquette_gestion.png", caption: "Maquette de la page de gestion : filtres, tableau des élèves et case à cocher pour préparer la tablette." }
      ]
    },
    {
      title: "Réalisation d’un modèle conceptuel de données (CDM)",
      categorie: "stage-1ere-annee",
      context: "Projet Professionnel",
      competences: ["Gérer le patrimoine informatique : Exploiter des référentiels, normes et standards adoptés par le prestataire informatique"],
      description: "J’ai conçu le modèle conceptuel de données de l’application pour structurer les informations sur les élèves et leurs tablettes, avant de créer la base de données.",
      link: "",
      image: "",
      gallery: [
        { image: "assets/1ere/Stage/IBA_MCD.png", caption: "Modèle Conceptuel de Données (MCD) de l’application." }
      ]
    },
    {
      title: "Conception et mise en place d’une base de données NoSQL ",
      categorie: "stage-1ere-annee",
      context: "Projet Professionnel",
      competences: ["Mettre à disposition des utilisateurs un service informatique : Réaliser les tests d’intégration et d’acceptation d’un service", "Organiser son développement professionnel : Mettre en œuvre des outils et stratégies de veille informationnelle"],
      description: "J’ai créé la base MongoDB « gestion-tablettes » avec la collection « eleves », où chaque document regroupe un élève et sa tablette, ce qui évite les jointures. J’y ai importé avec MongoDB Compass un fichier CSV de test d’environ 16 000 enregistrements simulés, pour tester les performances de l’import.",
      link: "",
      image: "",
      gallery: [
        { image: "assets/1ere/Stage/BD_structure.png", caption: "Structure de la base « gestion-tablettes » et exemple de document de la collection « eleves »." },
        { image: "assets/1ere/Stage/BD_test.png", caption: "Import dans MongoDB Compass d’un fichier CSV de test d’environ 16 000 enregistrements simulés." }
      ]
    },
    {
      title: "Développement d’une application de gestion de tablette web avec le framework Svelte",
      categorie: "stage-1ere-annee",
      dansListe: true, // affichée aussi sur la page Réalisations
      context: "Stage de 1ère année — Département de la Seine-Maritime",
      sousCompetencesEncadre: true,
      competences: ["Travailler en mode projet : Planifier les activités", "Développer la présence en ligne de l’organisation : Participer à l’évolution d’un site Web exploitant les données de l’organisation"],
      description: "Pendant mon stage, j’ai développé avec SvelteKit une application web qui permet aux prestataires du Département de suivre la préparation des tablettes prêtées aux collégiens.",
      link: "",
      image: "",
      gallery: [
        { section: { code: "B1.4", titre: "Planifier les activités", intro: "L’application devait être développée pendant mon stage, avec plusieurs tâches à enchaîner : la base de données, les imports, puis les pages. Mon tuteur m’a fait découvrir Redmine, un outil de gestion de projet, pour organiser ce travail." }, image: "assets/1ere/Stage/tableau_bord.png", caption: "Étape 1 — Organiser les tâches dans Redmine : mon tuteur y ajoutait les tâches, avec un descriptif et une date limite. Le diagramme de Gantt les place dans le calendrier : je voyais l’ordre à suivre et ce qui était prioritaire." },
        { section: { code: "B1.3", titre: "Participer à l’évolution d’un site Web exploitant les données de l’organisation", intro: "Le suivi des tablettes se faisait sur papier. Le Département avait besoin d’une application web qui exploite ses données : les élèves, les collèges, les classes et les tablettes. Pendant le développement, j’ai utilisé des données de test simulées." }, image: "assets/1ere/Stage/completion_resultat.png", caption: "Étape 1 — Exploiter les données : j’ai développé la page de vue d’ensemble. Elle calcule, à partir de la base MongoDB, le pourcentage de tablettes préparées par collège et par classe." },
        { image: "assets/1ere/Stage/gestion_resultat.png", caption: "Étape 2 — Rechercher et mettre à jour les données : sur la page de gestion, le technicien filtre les élèves par nom, établissement ou classe, puis coche la case quand la tablette est préparée." },
        { image: "assets/1ere/Stage/resultat_vue_apres.png", caption: "Étape 3 — Faire évoluer l’application : après mon stage, les équipes du Département ont continué et amélioré le projet. L’application est maintenant en production avec les vraies données : 10 795 tablettes préparées sur 12 434 au moment de la capture." }
      ],
      resume: [
        {
          code: "B1.4",
          sousCompetence: "Planifier les activités",
          points: ["Outil : Redmine, avec des tâches, des dates limites et un diagramme de Gantt."]
        },
        {
          code: "B1.3",
          sousCompetence: "Participer à l’évolution d’un site Web exploitant les données de l’organisation",
          points: ["Mon travail : la page de vue d’ensemble et la page de gestion.", "Résultat : une application reprise par le Département et mise en production."]
        }
      ]
    },
    {
      title: "A venir...",
      categorie: "stage-2eme-annee",
      context: "Projet de BTS — Compétences ....",
      competences: [""],
      description: "Décris en 2-3 phrases le besoin, ta solution, et ton rôle exact dans le projet.",
      link: "",
      image: "assets/1ere/Images-venir.png",
      gallery: [
        { image: "", caption: "Décris ce que montre cette capture." },
        { image: "", caption: "Décris ce que montre cette capture." }
      ]
    }
  ],

  // ----------------------------------------------------------
  // 7. VEILLE TECHNOLOGIQUE — ajoute une entrée à chaque article/sujet suivi
  // Trie du plus récent au plus ancien
  // ----------------------------------------------------------
  // ----------------------------------------------------------
  // VEILLE — présentation du sujet, avant la liste des news
  // ----------------------------------------------------------
  veilleIntro: {
    theme: "Thème suivi : le NoSQL — bases de données non relationnelles.",

    presentation: "Le NoSQL (\"Not Only SQL\") regroupe des bases de données qui s'éloignent du modèle relationnel classique (tables, jointures) au profit de structures plus flexibles : documents JSON (MongoDB), clé-valeur (Redis), colonnes (Cassandra) ou graphes (Neo4j). Ces bases sont nées pour répondre aux besoins de scalabilité et de flexibilité des applications web modernes à fort volume de données.",

    pourquoi: "J'ai choisi de suivre ce sujet car je maîtrise déjà les bases de données relationnelles (MySQL, SQL Server) dans ma formation, et je voulais comprendre un paradigme différent, de plus en plus utilisé dans les architectures web actuelles (API REST, applications temps réel). C'est aussi une compétence recherchée en entreprise, où SQL et NoSQL sont souvent utilisés en complément l'un de l'autre.",

    // Les 2 bornages qui délimitent le sujet de ta veille
    bornages: [
      {
        title: "Évolutions et innovations des bases NoSQL",
        description: "Suivre les évolutions, nouvelles fonctionnalités et innovations des technologies NoSQL."
      },
      {
        title: "Sécurité, performances et usages du NoSQL",
        description: "Suivre les enjeux de sécurité, de performances et les nouveaux usages des bases de données NoSQL."
      }
    ],

    // Outils utilisés pour effectuer ta veille
    outils: [
      {
        name: "Flux RSS / Feedly",
        description: "Agrégation d'articles techniques publiés sur des blogs spécialisés en base de données.",
        url: ""
      },
      {
        name: "Google Alertes",
        description: "Alertes automatiques par email sur les mots-clés \"NoSQL\", \"MongoDB\", \"Redis\".",
        url: ""
      },
      {
        name: "Newsletters techniques",
        description: "Ex : Developpez.com, JournalDuNet, pour les actualités françaises du secteur.",
        url: ""
      },
      {
        name: "TalkWalker",
        description: "Surveillance des actualités et des tendances liées aux technologies et aux bases de données sur le Web.",
        url: ""
      },
      {
        name: "MailBrew",
        description: "Centralisation et réception par e-mail des actualités et informations issues de différentes sources technologiques.",
        url: ""
      },
      {
        name: "FlipBoard",
        description: "Sélection et consultation d’articles d’actualité technologique provenant de différentes sources spécialisées.",
        url: ""
      },
      {
        name: "Inoreader",
        description: "Agrégation et suivi des flux RSS provenant de blogs et sites spécialisés dans les technologies et les bases de données.",
        url: ""
      },
      {
        name: "Visualping",
        description: "Surveillance de pages web : l'outil me prévient par e-mail quand une page change, par exemple la page des notes de version de MongoDB ou de Redis.",
        url: ""
      },
      {
        name: "Scoop.it",
        description: "Curation de contenus : je regroupe et classe par thème les articles trouvés sur le NoSQL pour garder une sélection organisée.",
        url: ""
      }
    ],

      // Comment tu as concrètement mis en pratique ce que tu as appris en veille
    miseEnOeuvre: {
      intro: "Voici comment j'ai concrètement appliqué mes recherches sur le NoSQL dans un projet.",
      points: [
        {
          title: "Test avec MongoDB",
          description: "Installation d'une base MongoDB en local, création d'une collection de test pour comparer la structuration des données avec une base relationnelle classique."
        },
        {
          title: "Application pendant mon stage",
          description: "J'ai utilisé MongoDB et MongoDB Compass pour créer la base « gestion-tablettes » d'une application de suivi de tablettes. Chaque document regroupe un élève et sa tablette, sans jointure, et j'ai testé l'import d'environ 16 000 enregistrements."
        }
      ]
    }
  },

    veille: [
    //Mars
    {
      date: "2026-03-26",
      title: "MongoDB continue de développer son utilisation dans l'IA",
      source: "InfoQ",
      url: "https://www.infoq.com/presentations/MongoDB-evolution/",
      tags: ["Evolutions et Innovations"],
      summary: "Une présentation publiée le 26 mars 2026 sur InfoQ revient sur l'évolution de MongoDB et sur la manière dont la base s'est développée depuis sa création. Les intervenants expliquent notamment comment son modèle de documents et son approche open source ont participé à son adoption. C'est une actualité assez simple pour comprendre pourquoi MongoDB est devenu l'une des bases NoSQL les plus connues"
    },

    {
      date: "2026-03-31",
      title: "MongoDB face à PostgreSQL : deux approches différentes",
      source: "UpCloud",
      url: "", // À RETROUVER : lien de l'article UpCloud (MongoDB face à PostgreSQL)
      tags: ["Securité et Performance"],
      summary: "Cet article compare MongoDB et PostgreSQL. Il explique que MongoDB est particulièrement intéressant lorsque les données évoluent rapidement et doivent être distribuées facilement, tandis que PostgreSQL reste très adapté aux données relationnelles et aux transactions. L'article montre surtout qu'il ne faut pas chercher à savoir quelle technologie est « meilleure », mais choisir celle qui correspond au besoin."
    },

    //Avril
    {
      date: "2026-04-20",
      title: "Redis s'intéresse au machine learning",
      source: "Redis",
      url: "https://redis.io/blog/introducing-redis-feature-form/",
      tags: ["Evolutions et Innovations"],
      summary: "Redis a présenté Redis Feature Form, une solution destinée à faciliter la gestion des données utilisées par les modèles de machine learning. L'objectif est de permettre aux équipes de mieux préparer et fournir les données nécessaires à leurs modèles."
    },
    {
      date: "2026-04-27",
      title: "Redis améliore la surveillance de ses applications",
      source: "Redis",
      url: "", // À RETROUVER : lien de l'article Redis sur OpenTelemetry
      tags: ["Securité et Performance"],
      summary: "Redis a présenté une intégration avec OpenTelemetry pour permettre aux développeurs de mieux observer les applications utilisant Redis. L'objectif est de suivre plus facilement les performances et de détecter les problèmes."
    },

    //Mai
    {
      date: "2026-05-07",
      title: "MongoDB adapte sa plateforme à l'IA",
      source: "MongoDB",
      url: "https://www.mongodb.com/company/newsroom/press-releases/mongodb-makes-enterprise-ai-production-ready",
      tags: ["Evolutions et Innovations"],
      summary: "MongoDB a annoncé de nouvelles fonctionnalités destinées à faciliter le développement d'applications utilisant l'intelligence artificielle. L'entreprise cherche notamment à réunir les données, la recherche et les fonctionnalités nécessaires aux agents IA dans une même plateforme."
    },
    {
      date: "2026-05-05",
      title: "Redis corrige plusieurs failles de sécurité",
      source: "Redis",
      url: "https://redis.io/blog/security-advisory-cve202623479-cve202625243-cve-2026-25588-cve202625589-cve-2026-23631/",
      tags: ["Securité et Performance"],
      summary: "Redis a annoncé la correction de plusieurs vulnérabilités de sécurité affectant certaines versions de Redis. Certaines de ces failles pouvaient, dans certaines conditions, permettre à un utilisateur authentifié de provoquer des problèmes importants sur le serveur. Redis a donc publié des correctifs et recommande aux utilisateurs de mettre leurs versions à jour."
    },

    //Juin
    {
      date: "2026-06-30",
      title: "MongoDB améliore l'accès aux données pour les entreprises",
      source: "MongoDB",
      url: "https://investors.mongodb.com/news-releases/news-release-details/mongodb-delivers-accurate-ai-retrieval-wherever-enterprise-data",
      tags: ["Securité et Performance"],
      summary: "MongoDB a annoncé de nouvelles possibilités pour permettre aux entreprises d'utiliser leurs données avec des applications d'IA, y compris dans des environnements privés ou sur leurs propres infrastructures. L'objectif est notamment de permettre aux entreprises de conserver davantage de contrôle sur leurs données tout en utilisant des fonctionnalités modernes de recherche."
    },
    {
      date: "2026-06-30",
      title: "Couchbase développe une infrastructure NoSQL pour les agents IA",
      source: "Block&Files",
      url: "https://www.blocksandfiles.com/ai-ml/2026/06/30/couchbase-wants-to-serve-and-remember-data-for-ai-agents/5264312",
      tags: ["Evolutions et Innovations"],
      summary: "Chris Mellor a publié un article présentant l'AI Data Plane de Couchbase, une nouvelle infrastructure destinée aux applications utilisant des agents d'intelligence artificielle. Elle permet notamment aux agents de conserver des informations et d'accéder à des données actualisées. Cette évolution montre que les bases NoSQL cherchent à s'adapter aux nouveaux usages de l'IA, au-delà du simple stockage de données."
    },

    //Juillet
    {
      date: "2026-07-06",
      title: "Netflix améliore les performances de Cassandra",
      source: "InfoQ",
      url: "https://www.infoq.com/news/2026/07/netflix-cassandra-partition/",
      tags: ["Securité et Performance"],
      summary: "InfoQ a présenté une évolution de l'infrastructure de Netflix utilisant Cassandra. Netflix cherchait notamment à réduire le temps nécessaire pour récupérer certaines données. L'article montre comment une grande entreprise peut adapter une base NoSQL pour répondre à des besoins de performance très importants."
    },
    {
      date: "2026-07-01",
      title: "MongoDB rend la recherche vectorielle plus accessible",
      source: "MongoDB",
      url: "https://www.mongodb.com/company/blog/product-release-announcements/mongodb-search-vector-search-now-run-anywhere",
      tags: ["Evolutions et Innovations"],
      summary: "MongoDB a annoncé que ses fonctionnalités de recherche textuelle et vectorielle étaient désormais disponibles dans davantage de déploiements. Cela permet aux développeurs d'utiliser MongoDB pour rechercher des informations de manière classique ou en fonction de leur sens. L'évolution est particulièrement intéressante pour les applications modernes utilisant l'IA."
    },

    //Août
    {
      date: "2026-08-16",
      title: "AWS ajoute la recherche vectorielle à DynamoDB",
      source: "InfoQ",
      url: "https://www.infoq.com/news/2026/08/aws-dynamodb-vector-search/",
      tags: ["Evolutions et Innovations"],
      summary: "InfoQ a annoncé qu'AWS ajoutait une fonctionnalité de recherche vectorielle directement à DynamoDB. Cette évolution permet aux développeurs d'utiliser DynamoDB pour certains besoins liés à la recherche sémantique et à l'IA. C'est un bon exemple de l'évolution des bases NoSQL vers les nouveaux usages liés à l'intelligence artificielle."
    },
    {
      date: "2026-08-24",
      title: "AWS renforce la sécurité de ses bases de données face aux nouveaux risques liés à l'IA",
      source: "TechTarget",
      url: "https://www.techtarget.com/data-technologies/feature/AWS-emphasizing-database-security-as-AI-powers-new-threats",
      tags: ["Securité et Performance"],
      summary: "Cet article consacré à l'évolution de la sécurité des bases de données AWS avec l'arrivée des agents d'IA. L'article explique que des services comme DynamoDB, DocumentDB et ElastiCache doivent désormais prendre en compte de nouveaux risques, car les agents IA peuvent accéder automatiquement à des données et effectuer des actions. AWS cherche donc à renforcer la sécurité directement dans ses services plutôt que de la considérer comme une étape ajoutée après coup."
    },
    
    // Septembre
    {
      date: "2026-09-29",
      title: "MongoDB lance MongoDB 9.0 et Atlas Infinite pour répondre aux besoins de l'IA",
      source: "MongoDB (communiqué de presse)",
      url: "https://mongodb.com/company/newsroom/press-releases/mongodb-launches-mongodb-9-0-the-best-version-ever-built-and-atlas-infinite-for-ai-scale-demand",
      tags: ["Evolutions et Innovations"],
      summary: "MongoDB annonce la version 9.0, plus rapide que la 8.0 : jusqu'à environ deux fois plus de débit sur les grosses instances. Elle ajoute aussi la recherche par préfixe, suffixe et sous-chaîne sur des données chiffrées avec Queryable Encryption. MongoDB présente également Atlas Infinite (en préversion publique), qui sépare le calcul du stockage pour les faire évoluer indépendamment."
    },
    {
      date: "2026-09-15",
      title: "Vulnérabilité de gravité élevée dans MongoDB Server (CVE-2026-82067)",
      source: "CSA Singapour (Cyber Security Agency)",
      url: "https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-122/",
      tags: ["Securité et Performance"],
      summary: "Une faille de gravité élevée (score CVSS 8,1) vient d'une erreur de gestion de la casse dans la validation de la configuration : le système d'autorisation peut rester désactivé au démarrage. Un attaquant sans authentification ayant accès au réseau pourrait alors effectuer des opérations d'administration. Les versions corrigées sont les 7.0.41, 8.0.30 et 8.3.9."
    },

    // Octobre
    {
      date: "2026-10-01",
      title: "Redis Software 8.2.6 : arrivée de Redis 8.8 et de la recherche sur Flex",
      source: "Redis (notes de version)",
      url: "https://redis.io/docs/latest/operate/rs/release-notes/rs-8-2-releases/rs-8-2-6-25/index.html.md",
      tags: ["Evolutions et Innovations"],
      summary: "Cette version de Redis Software (octobre 2026) intègre Redis 8.8, qui ajoute un type de données Array et la commande INCREX pour limiter le nombre de requêtes sans script. Elle apporte aussi Redis Search sur les bases Flex (en préversion) : les index peuvent être stockés sur disque flash et pas seulement en mémoire. Les exports peuvent maintenant être chiffrés avec une clé fournie par le client."
    },
    {
      date: "2026-10-07",
      title: "Grab réduit de moitié la latence de son service de compteurs en passant à Aerospike",
      source: "InfoQ",
      url: "https://www.infoq.com/news/2026/10/grab-counter-aerospike-migration/",
      tags: ["Securité et Performance"],
      summary: "Grab a migré le service de compteurs de sa plateforme anti-fraude vers la base NoSQL Aerospike. Il annonce environ 50 % de latence en moins (p99 en lecture), des données passées d'environ 3 To à 1 To et un coût par nœud réduit de 45 à 50 %. La migration s'est faite progressivement, avec des lectures en parallèle, sans interruption de service."
    },

    // Novembre
    {
      date: "2026-11-17",
      title: "Azure DocumentDB : les nouveautés annoncées à Microsoft Ignite 2026",
      source: "Microsoft DevBlogs",
      url: "https://devblogs.microsoft.com/documentdb/?p=266",
      tags: ["Evolutions et Innovations"],
      summary: "Microsoft annonce l'extension DocumentDB pour VS Code (disponible, gratuite et open source), la recherche en texte intégral (préversion) et un contrôle d'accès par rôles plus fin par base et par collection. Elle ajoute aussi de nouvelles options de déploiement avec Azure Arc et Azure Local. Ces services restent compatibles avec MongoDB."
    },
    {
      date: "2026-11-11",
      title: "Faille critique dans MongoDB Server (CVE-2026-118383) : mise à jour de sécurité urgente",
      source: "Datadog Security Labs",
      url: "https://securitylabs.datadoghq.com/articles/cve-2026-118383-mongodb-server-use-after-free/",
      tags: ["Securité et Performance"],
      summary: "MongoDB a publié le 10 novembre une mise à jour de sécurité pour une faille critique (score CVSS 9,5) dans les jeux de réplicas. Un attaquant sans authentification peut faire planter le serveur et, sous certaines conditions, exécuter du code. Les versions corrigées sont notamment la 9.0.7, la 8.0.37 et la 7.0.48. Les instances autonomes ne sont pas concernées."
    },
  ],

  // ----------------------------------------------------------
  // 8. RECTORAT — informations et documents officiels attendus
  // par ton établissement / académie pour la validation du
  // portfolio numérique (E4). Vérifie avec ton professeur la
  // liste exacte demandée et adapte les champs ci-dessous.
  // ----------------------------------------------------------
  rectorat: {
    introText: " Cette page présente mes réalisations professionnelles réalisées au fil de mon BTS, et les compétences que j'ai pu développer grâce à elles.",
      documents: [
      {
        title: "Tableau de synthèse des réalisations professionnelles",
        description: "Vous trouverez mes réalisations professionnelles ci-dessous :",
        preview: "assets/1ere/IBA_tableau_synthese_realisations_professionnelles_page.jpg",
        file: "assets/1ere/IBA_tableau_synthese_realisations_professionnelles_page.pdf"
      },
      {
      title: "Attestation de stage - 1ère année",
      description: "Vous trouverez mon attestation de stage de 1ère année ci-dessous :",
      preview: "assets/1ere/IBA_Attestation_Stage.png",
      group: "attestations-stage",
      file: "assets/1ere/IBA_Attestation_Stage.pdf"
      },
      {
      title: "Attestation de stage - 2ème année",
      description: "Vous trouverez mon attestation de stage de 2ème année ci-dessous :",
      preview: "assets/Images-venir.png",
      group: "attestations-stage",
      file: "assets/Images-venir.pdf"
      },

      // ... tes documents existants (Convention de stage, Attestation...) restent en dessous
    ]
  }
};