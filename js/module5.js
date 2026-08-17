// --- DONNÉES PÉDAGOGIQUES MODULE 5 (6 CHAPITRES APPROFONDIS) ---

// Chapitre 1 : L'identité, les mots de passe et la vie privée
const m5Chap1Items = [
  { id: 'stranger', name: "L'Anonymat et les Inconnus", icon: "👤", role: "Règle d'or", desc: "Sur Internet, n'importe qui peut mentir sur son âge, son visage ou ses intentions. Ne partage jamais ton nom complet, ton adresse, le nom de ton école ou ton numéro de téléphone.", tip: "Garde tes informations personnelles bien cachées !" },
  { id: 'password_pro', name: "L'Art du Mot de Passe Invincible", icon: "🔑", role: "Forteresse", desc: "Un bon mot de passe est long et mélange des majuscules, des minuscules, des chiffres et des symboles. Ne l'écris jamais sur un post-it collé sur l'écran et ne le donne à personne, pas même à tes copains.", tip: "Plus il est complexe, moins les pirates peuvent le deviner." },
  { id: 'webcam_privacy', name: "La Maîtrise de la Caméra", icon: "📷", role: "Intimité", desc: "La webcam et le micro de l'ordinateur sont des fenêtres sur ta vie privée. Désactive-les ou couvre l'objectif quand tu n'as pas cours ou pas besoin de discuter en visio.", tip: "Ton espace personnel t'appartient à 100%." },
  { id: 'shock_protection', name: "Gérer l'Inattendu et le Choc", icon: "😱", role: "Sang-froid", desc: "Si une image violente, triste ou bizarre surgit par accident, ne panique pas : ferme la page immédiatement avec la croix ou appelle un adulte. Tu n'es jamais responsable de ce que tu croises par hasard.", tip: "Fermer les yeux ou l'écran, c'est le réflexe numéro un." }
];

const m5Chap1Quiz = [
  { question: "Peux-tu donner ton nom complet et ton école à un nouvel 'ami' rencontré sur un jeu ?", answer: "Non, jamais de la vie", icon: "👤", options: ["Oui, si il est très gentil", "Non, jamais de la vie", "Oui pour qu'il vienne jouer", "Oui si c'est un enfant"] },
  { question: "Qu'est-ce qui caractérise un mot de passe très solide ?", answer: "Un mélange complexe de lettres, chiffres et symboles", icon: "🔑", options: ["Son prénom ou sa date de naissance", "Le mot 'secret123'", "Un mélange complexe de lettres, chiffres et symboles", "Le nom de son animal"] },
  { question: "Que faire si une image effrayante apparaît brusquement sur l'écran ?", answer: "Fermer la page d'un coup sec et prévenir un adulte", icon: "😱", options: ["Laisser ouvert pour regarder", "Fermer la page d'un coup sec et prévenir un adulte", "Prendre une photo", "Pleurer en silence"] },
  { question: "Est-il prudent de prêter son mot de passe à son meilleur ami pour qu'il joue à notre place ?", answer: "Non, le mot de passe est strictement personnel", icon: "🔒", options: ["Oui, c'est un ami de confiance", "Non, le mot de passe est strictement personnel", "Oui, s'il le jure sur l'honneur", "Oui le week-end seulement"] },
  { question: "Qui doit-on alerter immédiatement en cas de malaise ou de message bizarre en ligne ?", answer: "Un adulte de confiance (parents, professeur)", icon: "👨‍👩‍👦", options: ["Personne, pour ne pas avoir d'histoires", "Le voisin", "Un adulte de confiance (parents, professeur)", "Le chat du quartier"] },
  { question: "Où ne faut-il JAMAIS noter son mot de passe secret ?", answer: "Sur un post-it collé sur l'écran de l'ordinateur", icon: "📝", options: ["Dans sa tête", "Sur un carnet secret caché", "Sur un post-it collé sur l'écran de l'ordinateur", "Nulle part ailleurs"] },
  { question: "Est-ce que tout le monde dit la vérité sur Internet sur son identité ?", answer: "Non, n'importe qui peut se faire passer pour un autre", icon: "🎭", options: ["Oui, c'est interdit de mentir en ligne", "Non, n'importe qui peut se faire passer pour un autre", "Seulement les adultes", "Seulement les robots"] },
  { question: "Si un inconnu en ligne te demande de garder un secret vis-à-vis de tes parents, que faire ?", answer: "Le dire tout de suite à un parent", icon: "🚨", options: ["Garder le secret", "Le dire tout de suite à un parent", "Le dire à un autre inconnu", "Effacer l'historique"] },
  { question: "Pourquoi est-il conseillé de couvrir la webcam quand on ne l'utilise pas ?", answer: "Pour protéger sa vie privée et son intimité", icon: "📷", options: ["Pour économiser la batterie", "Pour protéger sa vie privée et son intimité", "Pour faire joli", "Pour nettoyer l'objectif"] },
  { question: "Que signifient les 'données personnelles' ?", answer: "Des informations intimes sur soi (nom, âge, adresse)", icon: "📋", options: ["Des dessins animés", "Des jeux vidéo", "Des informations intimes sur soi (nom, âge, adresse)", "La météo du jour"] },
  { question: "Si un jeu demande la carte bancaire des parents pour continuer, que faut-il faire ?", answer: "Arrêter le jeu et ne rien taper du tout", icon: "💳", options: ["Taper les chiffres au hasard", "Arrêter le jeu et ne rien taper du tout", "Emprunter la carte en cachette", "Demander au chat du jeu"] },
  { question: "Est-il facile de supprimer définitivement ce qu'on a publié sur Internet ?", answer: "Non, cela laisse presque toujours des traces", icon: "🌐", options: ["Oui, en un clic c'est effacé partout", "Non, cela laisse presque toujours des traces", "Oui, la nuit tout s'efface", "Non c'est impossible"] },
  { question: "Que faire face à des moqueries répétées d'un camarade sur un chat (cyberharcèlement) ?", answer: "Ne pas répondre, ne pas propager et le dire à un adulte", icon: "🛑", options: ["Insulter en retour", "Ne pas répondre, ne pas propager et le dire à un adulte", "Supprimer l'ordinateur", "Garder pour soi"] },
  { question: "Comment repérer visuellement un site web sécurisé dans l'adresse ?", answer: "Il y a un cadenas et https:// au début", icon: "🔒", options: ["Il est en couleur rouge", "Il y a un cadenas et https:// au début", "Il commence par virus://", "Il y a plein de pubs"] },
  { question: "À quoi sert Pixo tout au long de ce parcours ?", answer: "À t'accompagner pour grandir en sécurité sur l'ordinateur", icon: "🤖", options: ["À bloquer tous les jeux", "À t'accompagner pour grandir en sécurité sur l'ordinateur", "À effacer tes dessins", "À faire des blagues"] },
  { question: "Peut-on publier la photo de ses copains d'école sur les réseaux sans leur accord ?", answer: "Non, il faut toujours demander l'autorisation", icon: "📸", options: ["Oui, si on met un filtre rigolo", "Non, il faut toujours demander l'autorisation", "Oui, le soir seulement", "Oui, c'est automatique"] },
  { question: "Où est-il préférable d'installer l'ordinateur de la maison ?", answer: "Dans une pièce de vie commune et partagée", icon: "🏠", options: ["Dans la cave sombre", "Dans une pièce de vie commune et partagée", "Caché sous le lit", "Dehors sur le balcon"] },
  { question: "Si un message reçu sur un chat te met mal à l'aise ou te fait peur, que faire ?", answer: "En parler immédiatement à un adulte de confiance", icon: "💬", options: ["Garder le secret", "En parler immédiatement à un adulte de confiance", "Répondre par des menaces", "Éteindre la lumière"] },
  { question: "Est-ce prudent de cliquer sur un pop-up publicitaire qui promet un cadeau géant ?", answer: "Non, c'est un piège pour récupérer des infos", icon: "🎁", options: ["Oui, c'est de la chance", "Non, c'est un piège pour récupérer des infos", "Oui si le site est beau", "Oui tous les jours"] },
  { question: "Quel est le meilleur comportement général face à un doute informatique ?", answer: "Consulter un adulte de confiance sans hésiter", icon: "🛡️", options: ["Abandonner l'ordinateur", "Consulter un adulte de confiance sans hésiter", "Deviner au hasard", "Ne rien dire"] }
];

// Chapitre 2 : Les faux e-mails et le piège du Phishing
const m5Chap2Items = [
  { id: 'phishing_def', name: "Qu'est-ce que le Phishing (Hameçonnage) ?", icon: "🎣", role: "Piège rusé", desc: "Des escrocs envoient de faux messages en imitant de grandes marques (banques, opérateurs, sites de jeux) pour vous inciter à donner vos mots de passe et vos numéros secrets.", tip: "Ne mordez jamais à l'hameçon !" },
  { id: 'fake_win_m5', name: "Le Mensonge du 'Tu as gagné !'", icon: "🏆", role: "Illusion", desc: "Si un message clignotant annonce que vous avez gagné un smartphone ou de l'argent sans avoir participé à un concours, c'est une arnaque garantie à 100%.", tip: "Si c'est trop beau pour être vrai, c'est faux." },
  { id: 'sender_scrutinize', name: "Analyser l'Adresse de l'Expéditeur", icon: "✉️", role: "Indice clé", desc: "Regardez l'adresse e-mail complète de la personne qui écrit. Des fautes bizarres dans le nom du site (comme @amaazoon-secu.com) trahissent immédiatement les voleurs.", tip: "Le logo peut être copié, mais pas l'adresse officielle." },
  { id: 'urgency_pressure', name: "La Pression de l'Urgence", icon: "⏳", role: "Manipulation", desc: "Les arnaqueurs ordonnent d'agir en 5 minutes sous peine de blocage de compte. Cette panique provoquée est là pour vous empêcher de réfléchir.", tip: "Prenez toujours le temps de souffler et d'analyser." }
];

const m5Chap2Quiz = [
  { question: "Comment définit-on le 'Phishing' ou hameçonnage ?", answer: "Une technique d'escrocs pour voler des mots de passe par faux e-mail", icon: "🎣", options: ["Un jeu de pêche virtuel", "Une technique d'escrocs pour voler des mots de passe par faux e-mail", "Un logiciel de nettoyage", "Une application météo"] },
  { question: "Que faire en recevant un message disant 'Bravo, tu as gagné le dernier iPhone, clique vite ici' ?", answer: "Ne surtout pas cliquer et fermer le message", icon: "🏆", options: ["Cliquer tout de suite pour réclamer", "Donner son adresse", "Ne surtout pas cliquer et fermer le message", "Répondre avec son mot de passe"] },
  { question: "Pourquoi les escrocs écrivent-ils 'URGENT' en majuscules dans leurs messages ?", answer: "Pour nous faire paniquer et agir sans réfléchir", icon: "⏳", options: ["Pour être polis", "Pour nous faire paniquer et agir sans réfléchir", "Parce qu'ils sont pressés", "Pour aller plus vite"] },
  { question: "Quel élément faut-il inspecter en premier dans un e-mail suspect ?", answer: "L'adresse e-mail exacte de l'expéditeur", icon: "✉️", options: ["La couleur du texte", "L'adresse e-mail exacte de l'expéditeur", "La taille des images", "Le nombre de lignes"] },
  { question: "Est-il normal qu'un site officiel demande votre mot de passe par e-mail ?", answer: "Jamais de la vie, aucun site sérieux ne fait cela", icon: "🔑", options: ["Oui, pour vérifier le compte", "Jamais de la vie, aucun site sérieux ne fait cela", "Seulement le lundi", "Oui en cas de mise à jour"] },
  { question: "Qu'appelle-t-on une 'pièce jointe' suspecte dans un message ?", answer: "Un fichier piégé qui peut cacher un virus informatique", icon: "📎", options: ["Un cadeau surprise", "Un fichier piégé qui peut cacher un virus informatique", "Une photo de famille", "Une jolie chanson"] },
  { question: "Si l'adresse d'un message officiel contient des fautes bizarres ou des tirets en trop, qu'est-ce que c'est ?", answer: "Une fausse adresse et une tentative d'arnaque", icon: "🚨", options: ["L'adresse officielle", "Une fausse adresse et une tentative d'arnaque", "Une promotion spéciale", "Un robot gentil"] },
  { question: "Quel est le risque si un escroc récupère vos accès par faux e-mail ?", answer: "Il peut usurper votre identité et bloquer vos comptes", icon: "🔓", options: ["Il nettoie l'ordinateur", "Il peut usurper votre identité et bloquer vos comptes", "Il offre des cadeaux", "Il améliore la connexion"] },
  { question: "Est-ce qu'une administration ou une école demande un code secret par message ?", answer: "Non, jamais", icon: "❌", options: ["Oui par téléphone et e-mail", "Non, jamais", "Oui le soir", "Seulement en urgence"] },
  { question: "Que faut-il faire d'un e-mail clairement identifié comme une tentative d'arnaque ?", answer: "Le signaler comme spam et le supprimer", icon: "🗑️", options: ["Le transférer à toute l'école", "Répondre pour insulter l'escroc", "Le signaler comme spam et le supprimer", "L'imprimer dix fois"] },
  { question: "Pourquoi les faux e-mails comportent-ils souvent des fautes d'orthographe ?", answer: "Parce qu'ils sont rédigés rapidement par des fraudeurs", icon: "📝", options: ["C'est pour rire", "Parce qu'ils sont rédigés rapidement par des fraudeurs", "C'est du langage secret", "Pour tester notre français"] },
  { question: "En cas de doute sur un message reçu, qui devez-vous consulter en priorité ?", answer: "Un parent ou un adulte de confiance", icon: "👥", options: ["Le chat du voisin", "Un parent ou un adulte de confiance", "Le premier inconnu rencontré", "Personne, secret absolu"] },
  { question: "Qu'est-ce qu'un lien Internet piégé dans un e-mail ?", answer: "Un lien menant vers un faux site imitant l'original pour voler des infos", icon: "🔗", options: ["Un lien de téléchargement gratuit", "Un lien menant vers un faux site imitant l'original pour voler des infos", "Un lien magique", "Un dessin animé"] },
  { question: "Est-ce que cliquer sur un lien de phishing peut infecter l'appareil ?", answer: "Oui, cela peut installer des logiciels malveillants", icon: "🦠", options: ["Non jamais", "Oui, cela peut installer des logiciels malveillants", "Seulement sur les tablettes", "Non l'écran protège"] },
  { question: "Comment appelle-t-on le fait de voler l'identité numérique de quelqu'un ?", answer: "L'usurpation d'identité en ligne", icon: "🎭", options: ["Un jeu de rôle", "L'usurpation d'identité en ligne", "Un bug informatique", "Une mise à jour"] },
  { question: "Si un message prétend venir de l'école et réclame des codes, que faire ?", answer: "Vérifier directement auprès de l'école avec un parent", icon: "🏫", options: ["Envoyer les codes", "Vérifier directement auprès de l'école avec un parent", "Effacer l'école de sa mémoire", "Pleurer"] },
  { question: "Quel est le meilleur rempart contre les e-mails malveillants ?", answer: "La vigilance, le bon sens et l'avis d'un adulte", icon: "🛡️", options: ["Un antivirus payant magique", "La vigilance, le bon sens et l'avis d'un adulte", "Fermer les yeux", "Ne plus jamais ouvrir sa boîte mail"] },
  { question: "Si on clique par erreur sur un lien d'arnaque, quelle est la réaction immédiate ?", answer: "Avertir un parent et couper Internet si besoin", icon: "⚡", options: ["Attendre que l'ordinateur explose", "Avertir un parent et couper Internet si besoin", "Ne rien dire", "Mettre un autocollant"] },
  { question: "Est-ce que les escrocs copient les logos officiels des marques ?", answer: "Oui, pour tromper plus facilement les internautes", icon: "🎨", options: ["Non c'est interdit par la loi donc ils ne le font pas", "Oui, pour tromper plus facilement les internautes", "Les logos officiels ont une bague magique", "Non c'est impossible"] },
  { question: "Comment Pixo réagit-il quand tu déjoues une tentative de phishing ?", answer: "Il est super fier de ton sens de l'analyse !", icon: "🤖", options: ["Il s'en fiche", "Il est super fier de ton sens de l'analyse !", "Il se met en colère", "Il éteint l'ordinateur"] }
];

// Chapitre 3 : Les arnaques dans les jeux vidéo et le téléchargement
const m5Chap3Items = [
  { id: 'free_currency', name: "Les fausses monnaies de jeux (Robux/V-Bucks)", icon: "💎", role: "Piège à cadeaux", desc: "Des sites web mirobolants promettent des diamants, des V-Bucks ou des Robux gratuits en échange de vos identifiants. C'est toujours une supercherie pour pirater votre compte.", tip: "La monnaie de jeu gratuite n'existe pas sur les sites louches !" },
  { id: 'mod_dangers', name: "Les Mods et Fichiers Piégés", icon: "📦", role: "Virus cachés", desc: "Télécharger des extensions, des astuces ou des mods de jeux en dehors des boutiques officielles expose l'ordinateur à des logiciels malveillants destructeurs.", tip: "Téléchargez uniquement sur les plateformes officielles et sécurisées." },
  { id: 'fake_gamer_friends', name: "Les faux amis virtuels manipulateurs", icon: "🤝", role: "Méfiance absolue", desc: "Un joueur ultra-sympathique se lie d'amitié avec vous et vous demande votre mot de passe pour vous offrir un objet rare. C'est en réalité un voleur expérimenté.", tip: "Un vrai ami de jeu ne réclame jamais vos codes secrets." },
  { id: 'screen_balance', name: "L'Équilibre et le Temps d'Écran", icon: "⏰", role: "Bien-être", desc: "Passer des heures sans s'arrêter fatigue les yeux, le dos et l'esprit. Savoir s'arrêter pour bouger et jouer dehors est indispensable.", tip: "Le monde réel offre aussi de superbes aventures !" }
];

const m5Chap3Quiz = [
  { question: "Un site propose des milliers de Robux ou V-Bucks gratuits si on entre son mot de passe. Que faire ?", answer: "Quitter immédiatement, c'est une arnaque", icon: "💎", options: ["Donner le mot de passe", "Quitter immédiatement, c'est une arnaque", "Donner le mot de passe de maman", "Attendre les pièces"] },
  { question: "Pourquoi un joueur inconnu réclame-t-il votre mot de passe pour un skin rare ?", answer: "Pour voler votre compte et vos objets", icon: "🎁", options: ["Parce qu'il est très généreux", "Pour voler votre compte et vos objets", "Pour tester votre amitié", "Pour jouer à votre place"] },
  { question: "Où doit-on télécharger des jeux et des applications en toute sécurité ?", answer: "Sur les boutiques et plateformes officielles", icon: "📱", options: ["Sur n'importe quel site de recherche", "Sur les boutiques et plateformes officielles", "Sur des liens d'inconnus", "Sur un forum bizarre"] },
  { question: "Qu'est-ce qu'un 'Mod' ou cheat téléchargé sur un site non officiel ?", answer: "Un piège cachant souvent un virus informatique", icon: "🦠", options: ["Un cadeau magique", "Un piège cachant souvent un virus informatique", "Une amélioration officielle", "Un jeu de cartes"] },
  { question: "Est-ce qu'un modérateur officiel d'un jeu réclame un jour votre mot de passe ?", answer: "Jamais, ils n'ont pas besoin de votre mot de passe", icon: "🛡️", options: ["Oui pour vérifier le profil", "Jamais, ils n'ont pas besoin de votre mot de passe", "Oui le week-end", "Seulement sur certains serveurs"] },
  { question: "Que faire si un joueur vous insulte ou vous harcèle dans un jeu ?", answer: "Le bloquer, le signaler et le dire à un adulte", icon: "🛑", options: ["L'insulter plus fort", "Le bloquer, le signaler et le dire à un adulte", "Quitter Internet pour toujours", "Pleurer en cachette"] },
  { question: "Pourquoi est-il indispensable de faire des pauses régulières en jouant ?", answer: "Pour reposer ses yeux, son corps et son esprit", icon: "👀", options: ["Pour que l'ordinateur refroidisse", "Pour reposer ses yeux, son corps et son esprit", "Parce que c'est interdit de jouer", "Pour embêter les parents"] },
  { question: "Si un jeu demande de l'argent réel (carte bancaire) sans vos parents, que faire ?", answer: "Ne rien acheter et consulter ses parents", icon: "💳", options: ["Taper les numéros de la carte", "Ne rien acheter et consulter ses parents", "Emprunter la carte du grand frère", "C'est gratuit si on clique fort"] },
  { question: "Qu'appelle-t-on le cyberharcèlement dans les espaces de jeux ?", answer: "Des moqueries et agressions répétées par écrans interposés", icon: "💬", options: ["Un jeu de course rapide", "Des moqueries et agressions répétées par écrans interposés", "Un bug du clavier", "Une course de robots"] },
  { question: "Est-il prudent de mettre son vrai nom et son visage en photo de profil publique sur un jeu ?", answer: "Non, il vaut mieux utiliser un avatar fictif et rigolo", icon: "👤", options: ["Oui pour être célèbre", "Non, il vaut mieux utiliser un avatar fictif et rigolo", "Oui c'est obligatoire", "Oui pour avoir des amis"] },
  { question: "Que se passe-t-on si on clique sur un lien de téléchargement 'gratuit' sur un site louche ?", answer: "On risque d'attraper un logiciel malveillant ou espion", icon: "⚠️", options: ["On gagne une console", "On risque d'attraper un logiciel malveillant ou espion", "Le jeu s'installe tout seul", "Rien du tout"] },
  { question: "Si quelqu'un propose de l'argent de poche contre le téléchargement d'un fichier, que faire ?", answer: "Refuser net et prévenir un adulte", icon: "💸", options: ["Accepter immédiatement", "Refuser net et prévenir un adulte", "Donner son adresse", "Demander le double"] },
  { question: "Qu'est-ce qu'un avatar dans un jeu vidéo ?", icon: "👾", answer: "Un personnage virtuel qui nous représente à l'écran", options: ["Un virus très méchant", "Un personnage virtuel qui nous représente à l'écran", "Une pièce de l'ordinateur", "Un câble réseau"] },
  { question: "Est-ce que tous les jeux sur Internet conviennent aux enfants ?", answer: "Non, certains contiennent de la violence réservée aux adultes", icon: "🔞", options: ["Oui tous les jeux sont pour les enfants", "Non, certains contiennent de la violence réservée aux adultes", "Oui si on met des lunettes", "Oui la nuit"] },
  { question: "Que faire si un jeu commence à ramer ou ouvre des fenêtres publicitaires bizarres ?", answer: "Fermer le jeu et prévenir un adulte", icon: "💻", options: ["Continuer à jouer", "Fermer le jeu et prévenir un adulte", "Taper sur l'écran", "Mettre de l'eau"] },
  { question: "Pourquoi faut-il garder ses informations familiales secrètes dans les jeux ?", answer: "Pour empêcher des personnes malveillantes de les exploiter", icon: "🔒", options: ["Parce que c'est interdit de parler", "Pour empêcher des personnes malveillantes de les exploiter", "Pour faire mystérieux", "Pour gagner des points"] },
  { question: "Si un joueur envoie des messages privés intrusifs sur votre vie, quelle est la bonne attitude ?", answer: "Ne pas répondre et bloquer le joueur", icon: "🚫", options: ["Raconter toute sa vie", "Ne pas répondre et bloquer le joueur", "L'inviter chez soi", "Le supplier d'arrêter"] },
  { question: "Qu'est-ce qui caractérise un bon citoyen du jeu en ligne ?", answer: "Le respect, la courtoisie et le fair-play", icon: "🌟", options: ["Tricher pour gagner", "Le respect, la courtoisie et le fair-play", "Insulter les perdants", "Ne jamais dormir"] },
  { question: "Est-ce que Pixo aime que tu t'amuses tout en restant prudent ?", answer: "Oui ! Le jeu est formidable à condition d'être protégé", icon: "🤖", options: ["Non il interdit de jouer", "Oui ! Le jeu est formidable à condition d'être protégé", "Il aime les virus", "Il supprime les manettes"] },
  { question: "Es-tu prêt à devenir un gardien averti dans tous tes jeux favoris ?", answer: "Oui, prêt à protéger mon compte et mes amis !", icon: "🦸‍♂️", options: ["Non j'ai peur", "Oui, prêt à protéger mon compte et mes amis !", "Je préfère les arnaques", "Je ne sais pas"] }
];

// Chapitre 4 : La navigation saine, l'esprit critique et les fausses infos
const m5Chap4Items = [
  { id: 'fact_checking', name: "L'Esprit Critique et les Fausses Infos", icon: "🔍", role: "Sagesse", desc: "Tout ce qu'on lit sur Internet n'est pas vrai. Des articles ou des vidéos peuvent être truqués pour faire le buzz. Apprenez à douter et à vérifier.", tip: "L'information doit toujours être vérifiée auprès de sources fiables." },
  { id: 'digital_footprint', name: "La Trace Numérique", icon: "👣", role: "Mémoire du Web", desc: "Tout ce que l'on écrit, commente ou publie sur Internet laisse une trace indélébile qui peut rester visible pendant des années.", tip: "Réfléchis avant de publier : est-ce que j'aimerais que mes parents ou mes futurs profs voient ça ?" },
  { id: 'respect_others', name: "La Bienveillance et le Respect", icon: "🤝", role: "Humanité", desc: "Derrière chaque écran se trouve un être humain avec des sentiments. La gentillesse et le respect s'appliquent aussi bien dans la cour d'école que sur le web.", tip: "Ne écris jamais en ligne ce que tu ne dirais pas en face." },
  { id: 'adult_safety_net', name: "Le Filet de Sécurité des Adultes", icon: "👩‍🏫", role: "Bouclier ultime", desc: "Quel que soit le problème rencontré sur Internet (panne, peur, message bizarre, arnaque), un adulte de confiance sera toujours là pour t'aider sans te juger.", tip: "Tu n'es jamais seul face à un problème informatique." }
];

const m5Chap4Quiz = [
  { question: "Pourquoi faut-il douter de certaines informations lues sur Internet ?", answer: "Parce que tout le monde peut publier de fausses nouvelles (fake news)", icon: "🔍", options: ["Parce que l'ordinateur ment toujours", "Parce que tout le monde peut publier de fausses nouvelles (fake news)", "Parce que c'est écrit petit", "Parce que c'est en noir et blanc"] },
  { question: "Qu'appelle-t-on la 'trace numérique' ?", icon: "👣", answer: "Les empreintes et souvenirs laissés par nos actions sur Internet", options: ["Des traces de pas sur le clavier", "Les empreintes et souvenirs laissés par nos actions sur Internet", "Un virus de la souris", "Une panne d'écran"] },
  { question: "Pourquoi est-il crucial d'être poli et respectueux sur les réseaux et chats ?", answer: "Parce qu'il y a un vrai être humain avec des émotions derrière l'écran", icon: "🤝", options: ["Pour gagner des points", "Parce qu'il y a un vrai être humain avec des émotions derrière l'écran", "Parce que les robots surveillent", "Ce n'est pas important"] },
  { question: "Que faire si on découvre une information extravagante ou choquante sur un site web ?", answer: "Ne pas y croire aveuglément et vérifier avec un adulte", icon: "📰", options: ["La partager à toute la Terre", "Ne pas y croire aveuglément et vérifier avec un adulte", "Pleurer", "Changer d'ordinateur"] },
  { question: "Qu'est-ce qu'un citoyen du Web responsable ?", answer: "Quelqu'un qui sait se protéger, respecter les autres et réfléchir avant d'agir", icon: "🌟", options: ["Quelqu'un qui pirate les sites", "Quelqu'un qui sait se protéger, respecter les autres et réfléchir avant d'agir", "Quelqu'un qui ne dort jamais", "Quelqu'un qui casse le matériel"] },
  { question: "Si un 'ami' en ligne envoie une image ou un message choquant, que faire ?", answer: "Couper le contact, bloquer et montrer à un parent", icon: "🚨", options: ["Garder le secret", "Couper le contact, bloquer et montrer à un parent", "Transférer aux copains", "Effacer l'écran"] },
  { question: "Pourquoi ne faut-il pas croire les promesses de cadeaux extraordinaires en ligne ?", answer: "Parce que ce sont des pièges d'escrocs", icon: "🎁", options: ["Parce que le Père Noël n'existe pas sur le web", "Parce que ce sont des pièges d'escrocs", "Parce que le site est en panne", "Parce que c'est trop cher"] },
  { question: "À quoi sert l'historique de navigation sur un navigateur ?", icon: "📜", answer: "À garder la mémoire des sites visités (visible par les parents)", options: ["À nettoyer l'écran", "À garder la mémoire des sites visités (visible par les parents)", "À faire des dessins", "À accélérer les jeux"] },
  { question: "Si l'on crée un mot de passe robuste, à qui a-t-on le droit de le confier ?", answer: "Uniquement à ses parents en cas de besoin", icon: "🔑", options: ["À ses meilleurs copains", "À son animal de compagnie", "Uniquement à ses parents en cas de besoin", "À tout le monde sur le chat"] },
  { question: "A-t-on le droit de naviguer sur Internet sans aucune limite ni règle ?", answer: "Non, il existe des règles de protection indispensables pour les enfants", icon: "📋", options: ["Oui, liberté totale", "Non, il existe des règles de protection indispensables pour les enfants", "Oui dès minuit", "Oui si on a un chapeau"] },
  { question: "Que signifie 'garder ses informations personnelles secrètes' ?", answer: "Ne pas divulguer son nom, son adresse ou son école en ligne", icon: "🤐", options: ["Ne plus parler du tout", "Ne pas divulguer son nom, son adresse ou son école en ligne", "Manger des bonbons en cachette", "Éteindre le son"] },
  { question: "Si un site internet clignote avec des bannières 'FÉLICITATIONS VOUS AVEZ GAGNÉ', que faire ?", answer: "Fermer la page immédiatement sans hésiter", icon: "✖️", options: ["Cliquer pour voir le lot", "Fermer la page immédiatement sans hésiter", "Attendre le facteur", "Appeler un copain"] },
  { question: "Qu'est-ce que le cyberharcèlement exactement ?", answer: "Des attaques et méchancetés répétées par le biais des écrans", icon: "🛑", options: ["Un jeu de course de motos", "Des attaques et méchancetés répétées par le biais des écrans", "Un problème de câble réseau", "Un robot rapide"] },
  { question: "Pourquoi est-il important de faire des coupures loin des écrans au quotidien ?", answer: "Pour préserver sa santé, ses yeux et vivre des expériences réelles", icon: "🌳", options: ["Pour que l'ordinateur se repose", "Pour préserver sa santé, ses yeux et vivre des expériences réelles", "Parce que c'est ennuyeux", "Pour ranger sa chambre"] },
  { question: "Si une personne en ligne demande des choses bizarres ou de garder un lourd secret, que faire ?", answer: "Rompre le contact et en parler tout de suite à un adulte de confiance", icon: "🏃‍♂️", options: ["Obéir pour voir", "Rompre le contact et en parler tout de suite à un adulte de confiance", "Garder le secret", "Jouer à un autre jeu"] },
  { question: "Est-ce que Pixo est fier du chemin d'apprentissage informatique parcouru ?", answer: "Fier à 1000% ! Tu es devenu un vrai pro du numérique !", icon: "🤖", options: ["Il est triste", "Fier à 1000% ! Tu es devenu un vrai pro du numérique !", "Il s'endort", "Il redémarre"] },
  { question: "Qu'est-ce qu'un logiciel antivirus de protection ?", answer: "Un bouclier logiciel qui détecte et bloque les virus et menaces", icon: "🛡️", options: ["Un jeu de combat", "Un bouclier logiciel qui détecte et bloque les virus et menaces", "Un nettoyeur de clavier", "Une boîte magique"] },
  { question: "Pourquoi faut-il toujours réfléchir mûrement avant de cliquer sur un lien ?", answer: "Pour éviter de tomber sur un piège ou un faux site malveillant", icon: "🤔", options: ["Pour faire durer le plaisir", "Pour éviter de tomber sur un piège ou un faux site malveillant", "Parce que l'ordinateur est fatigué", "Pour rien du tout"] },
  { question: "Si l'on respecte scrupuleusement toutes ces règles de sécurité, qu'obtient-on ?", answer: "Le droit de profiter pleinement du Web en toute sérénité !", icon: "🏆", options: ["Un robot en plastique", "Le droit de profiter pleinement du Web en toute sérénité !", "Une amende", "Rien du tout"] },
  { question: "Es-tu prêt à valider ce passeport et à ouvrir le Web sécurisé avec Pixo ?", answer: "OUI ! Je suis un super citoyen du Web !", icon: "🚀", options: ["Non j'ai peur", "OUI ! Je suis un super citoyen du Web !", "Je veux recommencer au début", "Je ne sais pas"] }
];

// Chapitre 5 : Les pièges des réseaux sociaux et de la réputation en ligne
const m5Chap5Items = [
  { id: 'social_traps', name: "Les Pièges des Réseaux Sociaux", icon: "📱", role: "Illusion", desc: "Sur les réseaux, tout le monde montre une vie parfaite qui n'existe pas en réalité. Ne te compare jamais aux autres et protège tes publications.", tip: "Ce qu'on voit en ligne est souvent embelli ou faux." },
  { id: 'public_private', name: "Différence entre Public et Privé", icon: "👁️", role: "Frontière", desc: "Ce que tu postes en mode public peut être vu par des millions d'inconnus dans le monde entier. Apprends à régler tes comptes en mode privé ou restreint.", tip: "Si tu ne veux pas que toute ta ville le voie, ne le publie pas publiquement." },
  { id: 'deepfakes', name: "Les Vidéos Truquées (Deepfakes)", icon: "🎬", role: "Manipulation", desc: "Aujourd'hui, des ordinateurs peuvent fabriquer de fausses vidéos où l'on dirait qu'une vraie personne dit des choses qu'elle n'a jamais prononcées.", tip: "Il ne faut plus croire c'est-à-dire 'je l'ai vu de mes yeux en vidéo'." },
  { id: 'help_network', name: "Savoir Demander de l'Aide à Temps", icon: "🆘", role: "Solidarité", desc: "Si tu te sens harcelé, piégé ou dépassé par une situation sur Internet, parle-en tout de suite à tes parents, un professeur ou un adulte référent.", tip: "Le silence est le meilleur ami des escrocs ; la parole les détruit !" }
];

const m5Chap5Quiz = [
  { question: "Pourquoi faut-il se méfier des photos parfaites publiées par certains influenceurs en ligne ?", answer: "Parce qu'elles sont souvent retouchées, filtrées ou mises en scène", icon: "📱", options: ["Parce que ce sont des robots", "Parce qu'elles sont souvent retouchées, filtrées ou mises en scène", "Parce qu'elles viennent du futur", "Parce qu'elles sont en noir et blanc"] },
  { question: "Quelle est la différence entre une publication 'publique' et 'privée' ?", answer: "Le public est visible par n'importe quel inconnu sur Terre", icon: "👁️", options: ["Le public est visible par n'importe quel inconnu sur Terre", "Le privé est affiché sur la façade de l'école", "Il n'y a aucune différence", "Le public est payant"] },
  { question: "Qu'appelle-t-on une vidéo truquée de type 'Deepfake' ?", answer: "Une fausse vidéo fabriquée par ordinateur pour faire dire n'importe quoi à quelqu'un", icon: "🎬", options: ["Un film de science-fiction officiel", "Une fausse vidéo fabriquée par ordinateur pour faire dire n'importe quoi à quelqu'un", "Un bug de la webcam", "Une vidéo sous-marine"] },
  { question: "Que faut-il faire si l'on se sent menacé ou harcelé par des messages désagréables en ligne ?", answer: "En parler immédiatement à un adulte et conserver les preuves (captures)", icon: "🆘", options: ["Effacer l'ordinateur", "En parler immédiatement à un adulte et conserver les preuves (captures)", "Répondre par des insultes pires", "Garder le secret pour soi"] },
  { question: "Est-ce une bonne idée d'accepter en ami n'importe quel profil inconnu sur un réseau social ?", answer: "Non, il faut uniquement accepter des gens qu'on connaît dans la vraie vie", icon: "👥", options: ["Oui pour avoir plus de popularité", "Non, il faut uniquement accepter des gens qu'on connaît dans la vraie vie", "Oui si la photo est jolie", "Oui tous les jours"] },
  { question: "Pourquoi est-il important de réfléchir à sa réputation en ligne (e-réputation) ?", answer: "Parce que les traces que l'on laisse peuvent rester visibles longtemps", icon: "🌐", options: ["Pour faire rire", "Parce que les traces que l'on laisse peuvent rester visibles longtemps", "Pour changer de nom", "Ce n'est pas important"] },
  { question: "Que faire si un camarade publie une photo humiliante d'un autre élève sans son accord ?", answer: "Ne pas propager, dire de l'effacer et prévenir un adulte", icon: "🛑", options: ["Liker et partager", "Ne pas propager, dire de l'effacer et prévenir un adulte", "Rajouter un commentaire moqueur", "Ignorer totalement"] },
  { question: "Est-ce que tout ce qui fait le buzz sur les réseaux sociaux est vrai et intelligent ?", answer: "Non, beaucoup de buzz cherchent juste à attirer l'attention par des mensonges", icon: "📢", options: ["Oui si c'est partagé cent fois", "Non, beaucoup de buzz cherchent juste à attirer l'attention par des mensonges", "Oui la loi l'oblige", "Oui tous les soirs"] },
  { question: "Comment protéger ses comptes sur les réseaux sociaux ?", answer: "En activant les paramètres de confidentialité stricts", icon: "🔒", options: ["En mettant son numéro de téléphone en public", "En activant les paramètres de confidentialité stricts", "En prêtant son mot de passe", "En éteignant la lumière"] },
  { question: "Si quelqu'un se fait passer pour toi sur un réseau social (faux profil), que faire ?", answer: "Prévenir immédiatement ses parents et signaler le faux profil", icon: "🚨", options: ["Laisser couler", "Prévenir immédiatement ses parents et signaler le faux profil", "L'encourager", "Donner ses vrais secrets"] },
  { question: "Pourquoi les messages écrits un peu trop vite sur un coup de colère peuvent-ils faire du mal ?", answer: "Parce qu'ils blessent durablement sans qu'on puisse les effacer facilement", icon: "✍️", options: ["Parce qu'ils s'effacent en une heure", "Parce qu'ils blessent durablement sans qu'on puisse les effacer facilement", "Parce qu'ils bloquent l'écran", "Ils ne font jamais de mal"] },
  { question: "Quel est le rôle des modérateurs sur les plateformes et réseaux ?", answer: "De supprimer les contenus dangereux ou interdits aux enfants", icon: "🛡️", options: ["De voler les mots de passe", "De supprimer les contenus dangereux ou interdits aux enfants", "D'envoyer des virus", "De faire des blagues"] },
  { question: "Si un inconnu propose de se rencontrer en vrai après avoir discuté en ligne, que faire ?", answer: "Refuser absolument et prévenir ses parents tout de suite", icon: "🏃‍♂️", options: ["Y aller en cachette", "Refuser absolument et prévenir ses parents tout de suite", "Y aller avec un copain", "Demander un cadeau d'abord"] },
  { question: "Qu'appelle-t-on le cyber-bullying ou cyberharcèlement ?", answer: "De la violence verbale ou psychologique répétée en ligne", icon: "💻", options: ["Un match de sport en ligne", "De la violence verbale ou psychologique répétée en ligne", "Un jeu de stratégie", "Une mise à jour"] },
  { question: "Est-il utile d'enregistrer des captures d'écran en cas de harcèlement ou de messages bizarres ?", answer: "Oui, pour garder des preuves exactes à montrer aux adultes", icon: "📸", options: ["Non cela prend de la place", "Oui, pour garder des preuves exactes à montrer aux adultes", "C'est interdit par la loi", "Inutile complètement"] },
  { question: "Comment Pixo qualifie-t-il les vrais amis par rapport aux inconnus en ligne ?", answer: "Les vrais amis se connaissent et se respectent dans la vraie vie", icon: "🤖", options: ["Les inconnus sont toujours plus gentils", "Les vrais amis se connaissent et se respectent dans la vraie vie", "Tout le monde est pareils", "Les robots sont les meilleurs amis"] },
  { question: "Peut-on faire confiance à un profil qui promet des cadeaux si on poste des photos personnelles ?", answer: "Jamais de la vie, c'est un piège redoutable", icon: "🎁", options: ["Oui si le profil a une belle photo", "Jamais de la vie, c'est un piège redoutable", "Oui le week-end", "Oui si c'est un enfant"] },
  { question: "Que signifie 'réfléchir avant de publier' ?", answer: "S'assurer que le message est gentil, respectueux et sans danger", icon: "🧠", options: ["Attendre trois jours", "S'assurer que le message est gentil, respectueux et sans danger", "Écrire les yeux fermés", "Ne rien publier jamais"] },
  { question: "Si on a commis l'erreur de publier une bêtise ou une information perso, que faut-il faire ?", answer: "L'effacer tout de suite et en parler à un parent", icon: "⚡", options: ["La laisser pour voir", "L'effacer tout de suite et en parler à un parent", "Cacher l'ordinateur", "Pleurer en silence"] },
  { question: "Es-tu prêt à devenir un maître sage et protégé des réseaux sociaux ?", answer: "Oui, prêt à surfer avec prudence et intelligence !", icon: "🌟", options: ["Non j'ai peur", "Oui, prêt à surfer avec prudence et intelligence !", "Je veux supprimer mon compte", "Je ne sais pas"] }
];

// Chapitre 6 : Le Grand Passeport Final du Citoyen du Web (Accès Web Complet)
const m5Chap6Items = [
  { id: 'master_shield', name: "Le Bouclier Ultime du Citoyen du Web", icon: "🛡️", role: "Maîtrise totale", desc: "Tu possèdes désormais toutes les armes intellectuelles et pratiques pour déjouer les arnaques, repérer le phishing, protéger tes mots de passe et respecter les autres.", tip: "Tu es devenu un véritable expert de la sécurité numérique !" },
  { id: 'critical_mind', name: "L'Esprit Critique Permanent", icon: "🧠", role: "Sagesse", desc: "Ne crois jamais rien sur parole. Pose-toi toujours la question : Qui écrit ? Pourquoi ? Est-ce vrai ? Y a-t-il un piège ?", tip: "Le doute constructif est la meilleure armure de l'internaute." },
  { id: 'family_dialogue', name: "Le Dialogue Ouvert avec les Adultes", icon: "👨‍👩‍👧‍👦", role: "Confiance", desc: "La règle d'or absolue de la sécurité informatique est de tout partager avec ses parents ou ses professeurs en cas de doute ou de situation étrange.", tip: "Ensemble, aucun piège du web ne peut résister." },
  { id: 'web_freedom_unlocked', name: "Ouverture du Web Complet !", icon: "🌐", role: "Liberté méritée", desc: "Félicitations infinies ! Tu as validé l'intégralité de ton parcours de formation. Les portes du Web complet s'ouvrent à toi en toute sécurité et autonomie !", tip: "Profite pleinement de la magie d'Internet !" }
];

const m5Chap6Quiz = [
  { question: "Quel est le premier réflexe à avoir face à une situation inhabituelle ou effrayante sur l'ordinateur ?", answer: "En parler immédiatement à un adulte de confiance", icon: "🛡️", options: ["Effacer l'historique", "En parler immédiatement à un adulte de confiance", "Crier sur l'écran", "Continuer à jouer"] },
  { question: "Pourquoi les mots de passe ne doivent-ils jamais être partagés avec ses copains ?", answer: "Parce qu'ils sont strictement personnels et protègent notre identité", icon: "🔑", options: ["Parce que c'est payant", "Parce qu'ils sont strictement personnels et protègent notre identité", "Pour faire mystérieux", "Parce qu'ils s'usent si on les donne"] },
  { question: "Comment identifier une tentative de phishing par e-mail ?", answer: "En vérifiant l'adresse louche de l'expéditeur et les demandes urgentes d'infos", icon: "🎣", options: ["Le message est écrit en bleu", "En vérifiant l'adresse louche de l'expéditeur et les demandes urgentes d'infos", "Le logo est trop beau", "L'ordinateur vibre"] },
  { question: "Que faut-il faire face à des propositions de Robux ou V-Bucks gratuits en échange du mot de passe ?", answer: "Fermer le site immédiatement, c'est un piège de voleur", icon: "💎", options: ["Donner le mot de passe", "Fermer le site immédiatement, c'est un piège de voleur", "Attendre les pièces", "Donner le mot de passe de maman"] },
  { question: "Pourquoi l'esprit critique est-il indispensable sur Internet ?", answer: "Pour ne pas se faire avoir par les fausses informations et les arnaques", icon: "🧠", options: ["Pour aller plus vite", "Pour ne pas se faire avoir par les fausses informations et les arnaques", "Pour faire rire les copains", "Ce n'est pas utile"] },
  { question: "Que signifie 'garder sa vie privée secrète' en ligne ?", answer: "Ne jamais divulguer son adresse, son école ou son nom complet à des inconnus", icon: "🤐", options: ["Ne plus jamais parler à personne", "Ne jamais divulguer son adresse, son école ou son nom complet à des inconnus", "Manger en cachette", "Éteindre l'écran"] },
  { question: "Est-il prudent d'accepter des fichiers ou des programmes venant de sites bizarres ?", answer: "Non, ils peuvent contenir des virus ou logiciels espions destructeurs", icon: "⚠️", options: ["Oui si le logo est joli", "Non, ils peuvent contenir des virus ou logiciels espions destructeurs", "Oui pour les jeux", "Oui le soir"] },
  { question: "Que faire en cas de cyberharcèlement ou de messages menaçants ?", answer: "Conserver les preuves, bloquer et en parler aux parents et profs", icon: "🛑", options: ["Répondre par des insultes", "Conserver les preuves, bloquer et en parler aux parents et profs", "Supprimer l'ordinateur", "Garder le secret"] },
  { question: "À quoi sert la webcam lorsqu'elle n'est pas utilisée pour la classe ou la visio ?", answer: "À être fermée ou couverte pour préserver son intimité", icon: "📷", options: ["À filmer la pièce en continu", "À être fermée ou couverte pour préserver son intimité", "À faire de la lumière", "À nettoyer le bureau"] },
  { question: "Quel est le comportement d'un citoyen du Web responsable et exemplaire ?", answer: "Il se protège, respecte les autres, doute et communique avec les adultes", icon: "🌟", options: ["Il pirate les sites", "Il se protège, respecte les autres, doute et communique avec les adultes", "Il insulte ses adversaires", "Il ne fait jamais de pauses"] },
  { question: "Si un message clignote en annonçant que tu as gagné un gros lot sans participer, que fais-tu ?", answer: "Je ferme la page d'un coup sec, c'est un piège", icon: "🏆", options: ["Je clique pour récupérer le lot", "Je ferme la page d'un coup sec, c'est un piège", "Je donne mon adresse", "J'appelle mes amis"] },
  { question: "Pourquoi est-il important de faire des pauses sans écran chaque jour ?", answer: "Pour prendre soin de sa santé, de ses yeux et profiter du monde réel", icon: "🌳", options: ["Pour que l'ordinateur refroidisse", "Pour prendre soin de sa santé, de ses yeux et profiter du monde réel", "Parce que c'est interdit", "Pour ranger sa chambre"] },
  { question: "Où doit-on télécharger des applications, des jeux ou des modules en toute sécurité ?", answer: "Sur les boutiques et plateformes officielles des fabricants", icon: "📱", options: ["Sur des liens reçus par chat", "Sur les boutiques et plateformes officielles des fabricants", "Sur des forums louches", "Au hasard sur Internet"] },
  { question: "Peut-on faire confiance à un inconnu qui se montre extrêmement gentil et généreux en ligne ?", answer: "Méfiance absolue, il peut cacher de mauvaises intentions", icon: "🎭", options: ["Oui, tout le monde est gentil", "Méfiance absolue, il peut cacher de mauvaises intentions", "Oui si c'est un adulte", "Oui les yeux fermés"] },
  { question: "Quel est le meilleur outil de protection informatique d'après tout ce que tu as appris ?", answer: "Le dialogue de confiance avec les adultes et le bon sens", icon: "🛡️", options: ["Un antivirus payant magique", "Le dialogue de confiance avec les adultes et le bon sens", "Ne plus jamais allumer l'ordinateur", "Cacher l'écran"] },
  { question: "Que se passe-t-il quand on réussit ce grand parcours avec Pixo ?", answer: "On obtient son passeport du Web sécurisé et on débloque tout !", icon: "🚀", options: ["On recommence à zéro", "On obtient son passeport du Web sécurisé et on débloque tout !", "On casse l'ordinateur", "Rien du tout"] },
  { question: "Est-ce que Pixo est fier de ton parcours et de ton nouveau statut d'expert ?", answer: "Fier à 200% ! Tu es devenu un vrai champion du numérique !", icon: "🤖", options: ["Il est déçu", "Fier à 200% ! Tu es devenu un vrai champion du numérique !", "Il s'endort", "Il s'en fiche"] },
  { question: "Es-tu prêt à naviguer sur Internet en toute autonomie, sagesse et sécurité ?", answer: "OUI ! Prêt pour l'aventure du Web sécurisé !", icon: "🦸‍♂️", options: ["Non j'ai peur", "OUI ! Prêt pour l'aventure du Web sécurisé !", "Je préfère arrêter", "Je ne sais pas"] },
  { question: "Pourquoi ne faut-il jamais donner les codes bancaires de ses parents ?", answer: "Parce que ce sont des informations secrètes et protégées", icon: "💳", options: ["Parce que c'est interdit", "Parce que ce sont des informations secrètes et protégées", "Pour faire un jeu", "Parce que c'est interdit par le chat"] },
  { question: "Quel est le mot de la fin de Pixo pour ton apprentissage ?", answer: "Amuse-toi bien, reste prudent et parle toujours aux adultes en cas de doute !", icon: "🎉", options: ["Éteins tout", "Amuse-toi bien, reste prudent et parle toujours aux adultes en cas de doute !", "Ne joue plus", "Oublie tout"] }
];

// --- ÉTATS GLOBAUX MODULE 5 (6 CHAPITRES) ---

let m5CurrentChapter = 1; // 1 à 6
let m5CurrentTab = 'lesson'; // 'lesson', 'explore', 'quiz'
let m5QuizIndex = 0;
let m5QuizScore = 0;
let m5UnlockedChapters = JSON.parse(localStorage.getItem('pixo_m5_unlocked_v2') || '[1]'); 

// --- RENDU PRINCIPAL DU MODULE 5 ---

function renderModule5() {
  const main = document.getElementById('main-content');
  
  let html = `
    <div class="flex flex-col items-center justify-center max-w-4xl mx-auto py-2 w-full">
      <div class="bg-white p-6 rounded-3xl shadow-xl border-4 border-rose-400 w-full mb-4">
        
        <!-- En-tête du module -->
        <div class="flex items-center justify-between mb-4">
          <button onclick="renderWelcomePage()" class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold text-sm transition">
            ⬅️ Accueil
          </button>
          <h2 class="text-xl sm:text-2xl font-black text-rose-800 flex items-center gap-2">
            <span>🛡️</span> Module 5 : Sécurité & Web Sûr
          </h2>
          <div class="flex items-center gap-1 bg-yellow-100 px-3 py-1.5 rounded-2xl border-2 border-yellow-300">
            <span class="text-xl">🏆</span>
            <span class="font-black text-yellow-800 text-xs">${m5UnlockedChapters.length - 1} / 6 Chapitres</span>
          </div>
        </div>

        <!-- Sélecteur de Chapitres (1 à 6) avec verrouillage strict -->
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
  `;

  const chapTitles = [
    { id: 1, name: "1. Secrets & Identité", icon: "🔑" },
    { id: 2, name: "2. Faux e-mails & Phishing", icon: "🎣" },
    { id: 3, name: "3. Jeux & Arnaques Web", icon: "💎" },
    { id: 4, name: "4. Esprit Critique & Fake News", icon: "🔍" },
    { id: 5, name: "5. Réseaux & Réputation", icon: "📱" },
    { id: 6, name: "6. Passeport & Web Complet", icon: "🚀" }
  ];

  chapTitles.forEach(ch => {
    const isUnlocked = m5UnlockedChapters.includes(ch.id);
    const isCurrent = m5CurrentChapter === ch.id;
    
    let btnClass = "py-3 px-2 rounded-2xl font-black text-xs transition flex flex-col items-center gap-1 border-2 ";
    if (!isUnlocked) {
      btnClass += "bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed opacity-75";
    } else if (isCurrent) {
      btnClass += "bg-rose-600 text-white border-rose-700 shadow-md ring-2 ring-rose-300";
    } else {
      btnClass += "bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100";
    }

    html += `
      <button onclick="selectM5Chapter(${ch.id})" class="${btnClass}">
        <span class="text-xl">${isUnlocked ? ch.icon : '🔒'}</span>
        <span class="text-[11px] text-center leading-tight">${ch.name}</span>
      </button>
    `;
  });

  html += `
        </div>

        <!-- Sous-onglets du Chapitre Actif -->
        <div class="flex justify-center gap-3 mb-6 bg-gray-50 p-2 rounded-2xl border-2 border-gray-200">
          <button onclick="switchM5Tab('lesson')" id="m5-tab-lesson" class="px-4 py-2 rounded-xl font-black text-xs transition ${m5CurrentTab === 'lesson' ? 'bg-rose-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-gray-100'}">
            📖 1. Le Cours
          </button>
          <button onclick="switchM5Tab('explore')" id="m5-tab-explore" class="px-4 py-2 rounded-xl font-black text-xs transition ${m5CurrentTab === 'explore' ? 'bg-rose-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-gray-100'}">
            🔍 2. Exploration
          </button>
          <button onclick="switchM5Tab('quiz')" id="m5-tab-quiz" class="px-4 py-2 rounded-xl font-black text-xs transition ${m5CurrentTab === 'quiz' ? 'bg-amber-500 text-white shadow' : 'bg-white text-gray-700 hover:bg-gray-100'}">
            🎯 3. Quizz Final
          </button>
        </div>

        <!-- CONTENU DYNAMIQUE -->
        <div id="m5-content-area"></div>

      </div>
    </div>
  `;

  main.innerHTML = html;
  renderM5TabContent();
}

// --- GESTION DES CHAPITRES & ONGLETS ---

function selectM5Chapter(chId) {
  if (!m5UnlockedChapters.includes(chId)) {
    speakPixo("Ce chapitre est verrouillé ! Tu dois terminer le quizz du chapitre précédent pour le débloquer.");
    alert("🔒 Chapitre verrouillé ! Termine d'abord le quizz du chapitre précédent pour accéder à la suite.");
    return;
  }
  m5CurrentChapter = chId;
  m5CurrentTab = 'lesson';
  m5QuizIndex = 0;
  m5QuizScore = 0;
  renderModule5();
}

function switchM5Tab(tabName) {
  m5CurrentTab = tabName;
  if (tabName === 'quiz') {
    m5QuizIndex = 0;
    m5QuizScore = 0;
  }
  renderModule5();
}

// --- RENDU DU CONTENU DES ONGLETS ---

function renderM5TabContent() {
  const area = document.getElementById('m5-content-area');
  if (!area) return;

  if (m5CurrentTab === 'lesson') {
    renderM5Lesson(area);
  } else if (m5CurrentTab === 'explore') {
    renderM5Explore(area);
  } else if (m5CurrentTab === 'quiz') {
    renderM5Quiz(area);
  }
}

// 1. LE COURS
function renderM5Lesson(container) {
  let title = "";
  let text = "";
  let badgeName = "";

  if (m5CurrentChapter === 1) {
    title = "Chapitre 1 : L'Identité, les Mots de Passe et la Vie Privée";
    text = "Bienvenue dans le premier chapitre de sécurité informatique. L'ordinateur et Internet sont des outils formidables, mais n'importe qui peut se cacher derrière un écran en simulant une fausse identité. C'est pourquoi il ne faut jamais révéler son nom complet, son adresse personnelle, son école ou son numéro de téléphone à des inconnus. Vos mots de passe constituent la seule forteresse protégeant vos comptes : ils doivent être longs, secrets, complexes, et ne jamais être partagés. Enfin, apprenez à garder votre sang-froid : si une image violente ou un contenu inattendu surgit par erreur, fermez immédiatement la page et prévenez un adulte.";
    badgeName = "Gardien des Secrets";
  } else if (m5CurrentChapter === 2) {
    title = "Chapitre 2 : Chasser les Faux E-mails et le Phishing";
    text = "Le phishing, ou hameçonnage, est une technique utilisée par des escrocs sur Internet. Ils envoient des messages falsifiés en imitant à la perfection des marques célèbres pour vous faire peur ou vous faire miroiter des gains extraordinaires. Ils utilisent des mots de manipulation comme 'URGENT' pour vous pousser à agir sans réfléchir. Pour déjouer ces pièges, apprenez à scruter minutieusement l'adresse e-mail exacte de l'expéditeur et ne cliquez jamais sur les liens suspects.";
    badgeName = "Chasseur de Phishing";
  } else if (m5CurrentChapter === 3) {
    title = "Chapitre 3 : Jeux Vidéo, Fausses Monnaies et Arnaques";
    text = "Les univers de jeux en ligne attirent parfois des individus mal intentionnés. Des sites mirobolants promettent des milliers de Robux, de V-Bucks ou de diamants gratuits en échange de vos identifiants. C'est un mensonge absolu : personne ne distribue de monnaie de jeu gratuitement. Téléchargez toujours vos applications et jeux exclusivement sur les boutiques officielles de vos appareils.";
    badgeName = "Protecteur de Jeux";
  } else if (m5CurrentChapter === 4) {
    title = "Chapitre 4 : Esprit Critique et Chasse aux Fausses Infos";
    text = "Tout ce que l'on trouve écrit ou en vidéo sur Internet n'est pas authentique. Des articles mensongers et des fausses nouvelles circulent en permanence. Le rôle d'un citoyen du web éclairé est de développer son esprit critique : il faut apprendre à douter, à croiser les sources et à toujours valider les informations surprenantes avec un adulte. Souvenez-vous également de votre trace numérique.";
    badgeName = "Éclaireur du Web";
  } else if (m5CurrentChapter === 5) {
    title = "Chapitre 5 : Réseaux Sociaux et Réputation en Ligne";
    text = "Les réseaux sociaux donnent souvent une vision déformée de la réalité, où chacun cherche à montrer une vie parfaite. Ne vous comparez jamais à ces illusions. Apprenez à distinguer le public du privé. Si vous subissez le moindre comportement déplacé, des moqueries ou des menaces, parlez-en immédiatement à un adulte de confiance.";
    badgeName = "Maître des Réseaux";
  } else if (m5CurrentChapter === 6) {
    title = "Chapitre 6 : Le Passeport du Citoyen du Web";
    text = "Félicitations extraordinaires ! Vous avez traversé l'intégralité de ce parcours d'apprentissage rigoureux. Vous savez désormais sécuriser vos mots de passe, identifier les pièges du phishing, déjouer les arnaques de jeux et aiguiser votre esprit critique. Les portes du Web complet s'ouvrent à vous en toute sécurité. Profitez pleinement de la magie d'Internet !";
    badgeName = "Citoyen du Web Certifié 🚀";
  }

  container.innerHTML = `
    <div class="bg-rose-50 border-2 border-rose-200 p-6 rounded-2xl space-y-4">
      <div class="flex items-center gap-3">
        <span class="text-4xl">🛡️</span>
        <div>
          <span class="text-xs font-bold bg-rose-200 text-rose-900 px-3 py-1 rounded-full">Chapitre ${m5CurrentChapter} sur 6</span>
          <h3 class="text-xl font-black text-rose-900 mt-1">${title}</h3>
        </div>
      </div>
      <p class="text-gray-700 font-medium text-base leading-relaxed">
        ${text}
      </p>
      <div class="bg-white p-4 rounded-xl border border-rose-200 flex items-center gap-3 shadow-sm">
        <span class="text-2xl">🏆</span>
        <div>
          <h4 class="font-bold text-rose-900 text-sm">Objectif : Remporte le badge "${badgeName}"</h4>
          <p class="text-xs text-gray-500">Termine le quizz de ce chapitre pour débloquer ton badge et accéder à la suite !</p>
        </div>
      </div>
      <div class="text-center pt-2">
        <button onclick="switchM5Tab('explore')" class="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-2xl shadow-lg transition">
          Explorer les notions 🔍
        </button>
      </div>
    </div>
  `;
  speakPixo(text);
}

// 2. EXPLORATION
function renderM5Explore(container) {
  let items = [];
  if (m5CurrentChapter === 1) items = m5Chap1Items;
  else if (m5CurrentChapter === 2) items = m5Chap2Items;
  else if (m5CurrentChapter === 3) items = m5Chap3Items;
  else if (m5CurrentChapter === 4) items = m5Chap4Items;
  else if (m5CurrentChapter === 5) items = m5Chap5Items;
  else if (m5CurrentChapter === 6) items = m5Chap6Items;

  let html = `
    <div class="space-y-4">
      <div class="text-center mb-2">
        <h3 class="text-lg font-black text-rose-900">🔍 Exploration - Chapitre ${m5CurrentChapter}</h3>
        <p class="text-xs text-gray-600 font-semibold">Clique sur chaque élément pour écouter les conseils de Pixo.</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  `;

  items.forEach(item => {
    html += `
      <div onclick="selectM5ExploreItem('${item.id}')" id="m5-card-${item.id}" class="bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 p-4 rounded-2xl flex items-center gap-3 cursor-pointer transition shadow-sm">
        <span class="text-3xl">${item.icon}</span>
        <div>
          <h4 class="font-black text-rose-900 text-sm">${item.name}</h4>
          <span class="text-[10px] text-rose-600 font-semibold bg-white px-2 py-0.5 rounded-full">${item.role}</span>
        </div>
      </div>
    `;
  });

  html += `
      </div>
      <div id="m5-explore-detail" class="bg-rose-50 border-2 border-rose-200 p-4 rounded-2xl text-center mt-4">
        <span class="text-3xl block mb-1">🤖</span>
        <p class="text-rose-900 font-bold text-sm">
          Clique sur une carte ci-dessus pour découvrir les secrets de Pixo !
        </p>
      </div>
    </div>
  `;

  container.innerHTML = html;
  speakPixo("Explore les règles de sécurité de ce chapitre.");
}

function selectM5ExploreItem(itemId) {
  let items = [];
  if (m5CurrentChapter === 1) items = m5Chap1Items;
  else if (m5CurrentChapter === 2) items = m5Chap2Items;
  else if (m5CurrentChapter === 3) items = m5Chap3Items;
  else if (m5CurrentChapter === 4) items = m5Chap4Items;
  else if (m5CurrentChapter === 5) items = m5Chap5Items;
  else if (m5CurrentChapter === 6) items = m5Chap6Items;

  let item = items.find(i => i.id === itemId);
  if (!item) return;

  items.forEach(i => {
    const card = document.getElementById(`m5-card-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-rose-400', 'bg-rose-100');
  });

  const selectedCard = document.getElementById(`m5-card-${itemId}`);
  if (selectedCard) {
    selectedCard.classList.add('ring-4', 'ring-rose-400', 'bg-rose-100');
  }

  const detailBox = document.getElementById('m5-explore-detail');
  if (detailBox) {
    detailBox.innerHTML = `
      <div class="flex items-center justify-center gap-2 mb-2">
        <span class="text-3xl">${item.icon}</span>
        <h3 class="font-black text-rose-900">${item.name}</h3>
      </div>
      <p class="text-gray-700 font-medium mb-3">${item.desc}</p>
      <p class="text-rose-700 font-bold italic text-sm">💡 Conseil de Pixo : ${item.tip}</p>
    `;
    speakPixo(item.desc + " " + item.tip);
  }
}

// 3. QUIZZ FINAL ET DÉBLOCAGE AUTOMATIQUE
function renderM5Quiz(container) {
  let questions = [];
  if (m5CurrentChapter === 1) questions = m5Chap1Quiz;
  else if (m5CurrentChapter === 2) questions = m5Chap2Quiz;
  else if (m5CurrentChapter === 3) questions = m5Chap3Quiz;
  else if (m5CurrentChapter === 4) questions = m5Chap4Quiz;
  else if (m5CurrentChapter === 5) questions = m5Chap5Quiz;
  else if (m5CurrentChapter === 6) questions = m5Chap6Quiz;

  if (m5QuizIndex >= questions.length) {
    // DÉBLOCAGE AUTOMATIQUE DÈS LA FIN DU QUIZZ QUEL QUE SOIT LE SCORE
    unlockNextM5Chapter();
    let badgeName = getM5BadgeName(m5CurrentChapter);

    let html = `
      <div class="bg-amber-50 border-4 border-amber-300 p-6 rounded-3xl text-center space-y-4">
        <span class="text-6xl">🏆</span>
        <h3 class="text-2xl font-black text-amber-900">Quizz Terminé - Chapitre ${m5CurrentChapter}</h3>
        <p class="text-lg font-bold text-gray-700">Ton score : <span class="text-amber-600">${m5QuizScore} / ${questions.length}</span></p>
        
        <div class="bg-white border-2 border-emerald-300 p-4 rounded-2xl max-w-md mx-auto shadow-sm">
          <span class="text-3xl block mb-1">🏅</span>
          <h4 class="font-black text-emerald-800 text-lg">Badge Débloqué : "${badgeName}" !</h4>
          <p class="text-xs text-gray-600 mt-1">Félicitations ! Le chapitre suivant est maintenant débloqué.</p>
        </div>
        
        <div class="flex justify-center gap-3">
          <button onclick="restartM5Quiz()" class="px-5 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-2xl transition text-xs">
            Recommencer 🔄
          </button>
          <button onclick="selectM5Chapter(${m5CurrentChapter < 6 ? m5CurrentChapter + 1 : 6})" class="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-lg transition text-xs">
            ${m5CurrentChapter < 6 ? 'Passer au Chapitre Suivant 🚀' : 'Terminer le Parcours 🎓'}
          </button>
        </div>
      </div>
    `;
    container.innerHTML = html;
    speakPixo("Bravo ! Ton badge est débloqué et tu peux continuer.");
    return;
  }

  const q = questions[m5QuizIndex];

  let html = `
    <div class="bg-amber-50 border-2 border-amber-200 p-6 rounded-2xl space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold bg-amber-200 text-amber-900 px-3 py-1 rounded-full">Quizz Final - Question ${m5QuizIndex + 1} / ${questions.length}</span>
        <span class="text-2xl">${q.icon || '🎯'}</span>
      </div>
      <h3 class="text-lg font-black text-amber-900">${q.question}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
  `;

  q.options.forEach((opt) => {
    html += `
      <button onclick="answerM5Quiz('${opt.replace(/'/g, "\\'")}', '${q.answer.replace(/'/g, "\\'")}')" class="p-4 bg-white hover:bg-amber-100 border-2 border-amber-300 rounded-2xl font-bold text-amber-900 text-sm text-left transition shadow-sm">
        ${opt}
      </button>
    `;
  });

  html += `
      </div>
    </div>
  `;

  container.innerHTML = html;
  speakPixo(q.question);
}

function answerM5Quiz(selectedOption, correctOption) {
  if (selectedOption === correctOption) {
    m5QuizScore++;
    speakPixo("Bonne réponse !");
  } else {
    speakPixo("Ce n'est pas tout à fait ça.");
  }
  m5QuizIndex++;
  renderModule5();
}

function restartM5Quiz() {
  m5QuizIndex = 0;
  m5QuizScore = 0;
  renderModule5();
}

function unlockNextM5Chapter() {
  const nextChapter = m5CurrentChapter + 1;
  if (nextChapter <= 6 && !m5UnlockedChapters.includes(nextChapter)) {
    m5UnlockedChapters.push(nextChapter);
    localStorage.setItem('pixo_m5_unlocked_v2', JSON.stringify(m5UnlockedChapters));
  }
}

function getM5BadgeName(chapterId) {
  switch(chapterId) {
    case 1: return "Gardien des Secrets";
    case 2: return "Chasseur de Phishing";
    case 3: return "Protecteur de Jeux";
    case 4: return "Éclaireur du Web";
    case 5: return "Maître des Réseaux";
    case 6: return "Citoyen du Web Certifié 🚀";
    default: return "Expert Sécurité";
  }
}