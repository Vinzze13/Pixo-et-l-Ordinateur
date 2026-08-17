// --- DONNÉES PÉDAGOGIQUES MODULE 4 ---

const internetRules = [
  { id: 'secret', name: "Mes Informations Secrètes", icon: "🔒", role: "Vie privée", desc: "Ton nom de famille, ton adresse et ton école ne se partagent jamais sur Internet avec des inconnus.", tip: "Garde tes secrets bien au chaud !" },
  { id: 'bienveillance', name: "La Politesse et le Respect", icon: "🤝", role: "Gentillesse", desc: "Sur un chat ou un jeu en ligne, on écrit aux autres avec le même respect qu'à l'école.", tip: "Sois gentil, les mots comptent !" },
  { id: 'adultes', name: "En parler aux adultes", icon: "👩‍👦", role: "Sécurité", desc: "Si une image bizarre, un message méchant ou un pop-up étrange s'affiche, appelle tout de suite un adulte.", tip: "Tu n'es jamais seul(e) face à un problème !" },
  { id: 'temps', name: "Le Chrono des Écrans", icon: "⏱️", role: "Équilibre", desc: "Passer du temps sur l'ordinateur c'est chouette, mais il faut aussi jouer dehors et bouger son corps !", tip: "Pense à faire des pauses régulières !" }
];

const navigationTools = [
  { id: 'browser', name: "Le Navigateur Web", icon: "🌍", role: "La Fenêtre", desc: "C'est le logiciel (comme Chrome, Safari ou Firefox) qui sert à voyager sur tous les sites d'Internet.", tip: "C'est ton moyen de transport sur la toile !" },
  { id: 'url', name: "L'Adresse du Site (URL)", icon: "🔗", role: "Le Chemin", desc: "C'est la ligne magique tout en haut où l'on tape le nom du site que l'on veut visiter (ex: www.monjeu.fr).", tip: "Chaque site a sa propre adresse unique !" },
  { id: 'clic', name: "Le Clic et le Double-Clic", icon: "👆", role: "L'Action", desc: "Un clic sélectionne, un double-clic rapide ouvre le programme ou le dossier choisi.", tip: "Attention à ne pas cliquer trop vite !" }
];

const module4Quiz = [
  { question: "As-tu le droit de donner ton nom de famille et ton adresse à un inconnu sur Internet ?", answer: "Non, jamais !", icon: "🔒", options: ["Oui, c'est rigolo", "Non, jamais !", "Seulement le soir", "Si c'est un ami de mon chat"] },
  { question: "À quoi sert un navigateur Web (comme Chrome ou Firefox) ?", answer: "À voyager sur les sites d'Internet", icon: "🌍", options: ["À imprimer du papier", "À faire des crêpes", "À voyager sur les sites d'Internet", "À nettoyer l'écran"] },
  { question: "Que dois-tu faire si une image bizarre ou méchante s'affiche sur ton écran ?", answer: "Appeler un adulte tout de suite", icon: "👩‍👦", options: ["Crier sur l'ordinateur", "Appeler un adulte tout de suite", "Éteindre la lumière", "Manger un bonbon"] },
  { question: "Comment appelle-t-on la ligne tout en haut où l'on tape l'adresse d'un site ?", answer: "L'Adresse (URL)", icon: "🔗", options: ["Le Télévision", "L'Adresse (URL)", "La Clé USB", "Le Bouton magique"] },
  { question: "À qui peux-tu partager ton mot de passe secret ?", answer: "À personne, c'est secret !", icon: "🔑", options: ["À mon meilleur ami", "À mon jeu vidéo", "À personne, c'est secret !", "À tout le monde sur le chat"] } // <- Question supplémentaire ajoutée
];

let m4QuizIndex = 0;
let m4QuizScore = 0;
let m4Badges = JSON.parse(localStorage.getItem('pixo_badges_m4') || '[]');

// --- AFFICHAGE PRINCIPAL DU MODULE 4 ---

function renderModule4() {
  const main = document.getElementById('main-content');
  
  let html = `
    <div class="flex flex-col items-center justify-center max-w-4xl mx-auto py-2 w-full">
      <div class="bg-white p-6 rounded-3xl shadow-xl border-4 border-indigo-400 w-full mb-4">
        
        <!-- En-tête du module -->
        <div class="flex items-center justify-between mb-4">
          <button onclick="renderWelcomePage()" class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold text-sm transition">
            ⬅️ Accueil
          </button>
          <h2 class="text-xl sm:text-2xl font-black text-indigo-800 flex items-center gap-2">
            <span>🌐</span> Module 4 : Internet & Sécurité
          </h2>
          <div class="flex items-center gap-1 bg-yellow-100 px-3 py-1.5 rounded-2xl border-2 border-yellow-300">
            <span class="text-xl">🏆</span>
            <span class="font-black text-yellow-800 text-xs">${m4Badges.length} / 3</span>
          </div>
        </div>

        <!-- Onglets principaux -->
        <div class="grid grid-cols-4 gap-2 mb-6">
          <button onclick="switchModule4Tab('lesson')" id="m4-tab-lesson" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-600 text-white shadow-md transition text-center">
            📖 1. Le Cours
          </button>
          <button onclick="switchModule4Tab('explore')" id="m4-tab-explore" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 transition text-center">
            🔍 2. Exploration
          </button>
          <button onclick="switchModule4Tab('game')" id="m4-tab-game" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-blue-100 text-blue-800 hover:bg-blue-200 transition text-center">
            🎮 3. Le Vrai/Faux
          </button>
          <button onclick="switchModule4Tab('quiz')" id="m4-tab-quiz" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition text-center">
            🎯 4. Le Défi
          </button>
        </div>

        <!-- SECTION 1 : LE COURS -->
        <div id="m4-section-lesson" class="space-y-4">
          <div class="bg-indigo-50 border-2 border-indigo-200 p-5 rounded-2xl">
            <h3 class="text-lg font-black text-indigo-900 mb-2 flex items-center gap-2"><span>🌍</span> C'est quoi Internet ?</h3>
            <p class="text-gray-700 font-medium text-sm sm:text-base leading-relaxed mb-3">
              Internet, c'est une immense toile d'araignée magique qui relie des millions d'ordinateurs partout sur la Terre. Grâce à lui, on peut envoyer des messages, regarder des dessins animés et apprendre plein de choses !
            </p>
          </div>

          <div class="bg-rose-50 border-2 border-rose-200 p-5 rounded-2xl">
            <h3 class="text-lg font-black text-rose-900 mb-2 flex items-center gap-2"><span>🛡️</span> Les Règles d'Or de la Sécurité</h3>
            <ul class="text-gray-700 text-sm space-y-2 font-medium">
              <li>✅ <b>Règle 1 :</b> Je ne donne jamais mon nom, mon adresse ou mon école à des inconnus.</li>
              <li>✅ <b>Règle 2 :</b> Si un message me met mal à l'aise, j'en parle tout de suite à papa, maman ou un adulte de confiance.</li>
              <li>✅ <b>Règle 3 :</b> Je reste poli avec tout le monde sur les jeux en réseau.</li>
            </ul>
          </div>

          <div class="text-center pt-2">
            <button onclick="switchModule4Tab('explore')" class="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-lg transition">
              Explorer les outils du web 🚀
            </button>
          </div>
        </div>

        <!-- SECTION 2 : EXPLORATION -->
        <div id="m4-section-explore" class="hidden space-y-4">
          <div class="flex justify-center gap-3 mb-4">
            <button onclick="switchM4ExploreSub('net')" id="sub-m4-net" class="px-4 py-2 rounded-xl font-black text-xs bg-indigo-600 text-white transition">
              🛡️ Les Règles d'Or
            </button>
            <button onclick="switchM4ExploreSub('tools')" id="sub-m4-tools" class="px-4 py-2 rounded-xl font-black text-xs bg-purple-100 text-purple-700 transition">
              🌍 Outils & Navigation
            </button>
          </div>

          <!-- Grille Règles -->
          <div id="m4-grid-net" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  `;

  internetRules.forEach(item => {
    html += `
      <div onclick="selectM4Item('net', '${item.id}')" id="m4-card-net-${item.id}" class="bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-300 p-4 rounded-2xl flex items-center gap-3 cursor-pointer transition shadow-sm">
        <span class="text-3xl">${item.icon}</span>
        <div>
          <h4 class="font-black text-indigo-900 text-sm">${item.name}</h4>
          <span class="text-[10px] text-indigo-600 font-semibold bg-white px-2 py-0.5 rounded-full">${item.role}</span>
        </div>
      </div>
    `;
  });

  html += `
          </div>

          <!-- Grille Outils (cachée) -->
          <div id="m4-grid-tools" class="grid grid-cols-1 sm:grid-cols-3 gap-3 hidden">
  `;

  navigationTools.forEach(item => {
    html += `
      <div onclick="selectM4Item('tools', '${item.id}')" id="m4-card-tools-${item.id}" class="bg-purple-50 hover:bg-purple-100 border-2 border-purple-300 p-4 rounded-2xl flex flex-col items-center text-center cursor-pointer transition shadow-sm">
        <span class="text-3xl mb-1">${item.icon}</span>
        <h4 class="font-black text-purple-900 text-xs mb-1">${item.name}</h4>
        <span class="text-[10px] text-purple-600 font-semibold bg-white px-2 py-0.5 rounded-full">${item.role}</span>
      </div>
    `;
  });

  html += `
          </div>

          <!-- Zone Detail -->
          <div id="m4-detail-box" class="bg-indigo-50 border-2 border-indigo-200 p-4 rounded-2xl text-center mt-4">
            <span class="text-3xl block mb-1">🤖</span>
            <p class="text-indigo-900 font-bold text-sm">
              Clique sur un élément pour que Pixo t'explique comment naviguer en sécurité !
            </p>
          </div>
        </div>

        <!-- SECTION 3 : MINI-JEU VRAI / FAUX -->
        <div id="m4-section-game" class="hidden space-y-4">
          <div class="bg-blue-50 border-4 border-blue-300 p-5 rounded-2xl text-center">
            <span class="text-4xl block mb-2">🤔</span>
            <h3 class="text-lg font-black text-blue-900 mb-1">Le Jeu du Vrai ou Faux</h3>
            <p class="text-gray-700 text-xs sm:text-sm font-semibold mb-4">
              Lis l'affirmation de Pixo et décide si c'est Vrai ou Faux !
            </p>
            <div id="m4-game-container"></div>
          </div>
        </div>

        <!-- SECTION 4 : LE DEFI (QUIZ) -->
        <div id="m4-section-quiz" class="hidden">
          <div id="m4-quiz-container"></div>
        </div>

      </div>
    </div>
  `;

  main.innerHTML = html;
  speakPixo("Bienvenue dans le Module 4 ! Découvre comment voyager sur Internet en toute sécurité avec Pixo !");
}

// --- GESTION DES ONGLETS PRINCIPAUX ---

function switchModule4Tab(tabName) {
  const lessonSec = document.getElementById('m4-section-lesson');
  const exploreSec = document.getElementById('m4-section-explore');
  const gameSec = document.getElementById('m4-section-game');
  const quizSec = document.getElementById('m4-section-quiz');

  const lessonTab = document.getElementById('m4-tab-lesson');
  const exploreTab = document.getElementById('m4-tab-explore');
  const gameTab = document.getElementById('m4-tab-game');
  const quizTab = document.getElementById('m4-tab-quiz');

  lessonTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-100 text-indigo-800 hover:bg-indigo-200 transition text-center";
  exploreTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 transition text-center";
  gameTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-blue-100 text-blue-800 hover:bg-blue-200 transition text-center";
  quizTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition text-center";

  lessonSec.classList.add('hidden');
  exploreSec.classList.add('hidden');
  gameSec.classList.add('hidden');
  quizSec.classList.add('hidden');

  if (tabName === 'lesson') {
    lessonSec.classList.remove('hidden');
    lessonTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-600 text-white shadow-md transition text-center";
    speakPixo("Lis bien les règles d'or pour devenir un internaute super prudent !");
  } else if (tabName === 'explore') {
    exploreSec.classList.remove('hidden');
    exploreTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-600 text-white shadow-md transition text-center";
    speakPixo("Explore les règles de sécurité et les navigateurs web !");
  } else if (tabName === 'game') {
    gameSec.classList.remove('hidden');
    gameTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-blue-600 text-white shadow-md transition text-center";
    initM4Game();
  } else if (tabName === 'quiz') {
    quizSec.classList.remove('hidden');
    quizTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-500 text-white shadow-md transition text-center";
    m4QuizIndex = 0;
    m4QuizScore = 0;
    renderM4QuizQuestion();
  }
}

// --- SOUS-ONGLETS EXPLORATION ---

function switchM4ExploreSub(sub) {
  const netGrid = document.getElementById('m4-grid-net');
  const toolsGrid = document.getElementById('m4-grid-tools');
  const netBtn = document.getElementById('sub-m4-net');
  const toolsBtn = document.getElementById('sub-m4-tools');

  if (sub === 'net') {
    netGrid.classList.remove('hidden');
    toolsGrid.classList.add('hidden');
    netBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-indigo-600 text-white transition";
    toolsBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-purple-100 text-purple-700 transition";
    speakPixo("Découvre les règles indispensables pour surfer en sécurité !");
  } else {
    netGrid.classList.add('hidden');
    toolsGrid.classList.remove('hidden');
    toolsBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-purple-600 text-white transition";
    netBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-indigo-100 text-indigo-700 transition";
    speakPixo("Découvre les navigateurs et les adresses pour voyager sur Internet !");
  }
}

function selectM4Item(type, itemId) {
  let item = (type === 'net') ? internetRules.find(i => i.id === itemId) : navigationTools.find(i => i.id === itemId);
  if (!item) return;

  internetRules.forEach(i => {
    const card = document.getElementById(`m4-card-net-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  });
  navigationTools.forEach(i => {
    const card = document.getElementById(`m4-card-tools-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  });

  const selectedCard = document.getElementById(`m4-card-${type}-${itemId}`);
  if (selectedCard) {
    selectedCard.classList.add('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  }

  const detailBox = document.getElementById('m4-detail-box');
  if (detailBox) {
    detailBox.innerHTML = `
      <div class="flex items-center justify-center gap-2 mb-2">
        <span class="text-3xl">${item.icon}</span>
        <h3 class="text-lg font-black text-indigo-900">${item.name}</h3>
        <span class="text-xs bg-white px-2 py-0.5 rounded-full font-bold text-indigo-600 shadow-sm">${item.role}</span>
      </div>
      <p class="text-gray-700 font-medium text-base mb-2">${item.desc}</p>
      <p class="text-xs text-indigo-600 font-bold bg-white py-1 px-3 rounded-full inline-block shadow-inner">
        💡 Astuce de Pixo : ${item.tip}
      </p>
    `;
  }

  speakPixo(`${item.name}. ${item.desc}`);
}

// --- MINI-JEU VRAI / FAUX ---

const m4GameStatements = [
  { text: "Je peux donner mon mot de passe secret à mon meilleur copain.", answer: false, explanation: "Ton mot de passe ne se partage avec PERSONNE, même pas ton meilleur ami !" },
  { text: "Si un message bizarre s'affiche, je dois le dire à un adulte.", answer: true, explanation: "Exact ! Un adulte saura toujours comment t'aider." },
  { text: "Internet est une grande toile qui relie les ordinateurs du monde entier.", answer: true, explanation: "C'est tout à fait ça !" },
  { text: "Je peux passer toute la nuit devant l'écran sans faire de pause.", answer: false, explanation: "Il faut savoir s'arrêter pour reposer ses yeux et bouger !" }
];

let m4GameIndex = 0;

function initM4Game() {
  m4GameIndex = 0;
  renderM4GameCard();
}

function renderM4GameCard() {
  const container = document.getElementById('m4-game-container');
  if (!container) return;

  if (m4GameIndex >= m4GameStatements.length) {
    awardM4Badge('game');
    container.innerHTML = `
      <div class="bg-white p-6 rounded-2xl shadow-inner border-2 border-blue-200 text-center">
        <span class="text-5xl block mb-2">🎉</span>
        <h4 class="text-xl font-black text-blue-800 mb-1">Super ! Tu as gagné le Badge Prudence !</h4>
        <p class="text-gray-600 text-sm mb-4">Tu connais toutes les astuces pour surfer en sécurité.</p>
        <button onclick="initM4Game()" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl shadow transition">
          Rejouer au Vrai/Faux 🔄
        </button>
      </div>
    `;
    speakPixo("Bravo ! Tu as gagné le badge prudence pour le module 4 !");
    return;
  }

  const stmt = m4GameStatements[m4GameIndex];
  container.innerHTML = `
    <div class="bg-white p-6 rounded-2xl shadow-md border-2 border-blue-200 mb-4 inline-block max-w-lg">
      <span class="text-3xl block mb-2">💬</span>
      <h4 class="text-base sm:text-lg font-black text-indigo-900 mb-4">"${stmt.text}"</h4>
      <div class="flex justify-center gap-4">
        <button onclick="checkM4GameAnswer(true, ${stmt.answer}, '${stmt.explanation.replace(/'/g, "\\'")}')" class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl shadow transition transform hover:scale-105">
          ✅ VRAI
        </button>
        <button onclick="checkM4GameAnswer(false, ${stmt.answer}, '${stmt.explanation.replace(/'/g, "\\'")}')" class="px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-2xl shadow transition transform hover:scale-105">
          ❌ FAUX
        </button>
      </div>
    </div>
  `;
  speakPixo(stmt.text);
}

function checkM4GameAnswer(userChoice, correctChoice, explanation) {
  const container = document.getElementById('m4-game-container');
  if (userChoice === correctChoice) {
    speakPixo("Bravo, bonne réponse !");
    container.innerHTML = `
      <div class="bg-green-100 border-4 border-green-400 p-5 rounded-2xl text-center max-w-lg mx-auto">
        <span class="text-4xl block mb-2">🎉</span>
        <h4 class="text-lg font-black text-green-800 mb-1">C'est gagné !</h4>
        <p class="text-green-700 text-sm font-bold mb-4">${explanation}</p>
        <button onclick="nextM4GameStep()" class="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl shadow transition">
          Affirmation suivante ➡️
        </button>
      </div>
    `;
  } else {
    speakPixo("Oups, ce n'est pas tout à fait ça.");
    container.innerHTML = `
      <div class="bg-rose-100 border-4 border-rose-300 p-5 rounded-2xl text-center max-w-lg mx-auto">
        <span class="text-4xl block mb-2">😅</span>
        <h4 class="text-lg font-black text-rose-800 mb-1">Oups ! C'était raté</h4>
        <p class="text-rose-700 text-sm font-bold mb-4">${explanation}</p>
        <button onclick="nextM4GameStep()" class="px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-xl shadow transition">
          Affirmation suivante ➡️
        </button>
      </div>
    `;
  }
}

function nextM4GameStep() {
  m4GameIndex++;
  renderM4GameCard();
}

// --- GESTION DU QUIZ ---

function renderM4QuizQuestion() {
  const container = document.getElementById('m4-quiz-container');
  if (!container) return;

  if (m4QuizIndex >= module4Quiz.length) {
    let badgeEarnedHTML = "";
    
    // Condition : sans-faute obligatoire (5/5) pour débloquer le badge du défi
    if (m4QuizScore === module4Quiz.length) {
      awardM4Badge('quiz');
      // Déblocage global du badge 4 sur la page d'accueil
      if (typeof unlockBadge === 'function') {
        unlockBadge(4);
      }
      badgeEarnedHTML = `
        <div class="my-4 p-3 bg-yellow-100 rounded-xl border-2 border-yellow-300 inline-block animate-bounce">
          <span class="text-2xl">🏅</span>
          <span class="font-black text-yellow-900 text-sm">Badge du Défi Déverrouillé !</span>
        </div>
      `;
    } else {
      badgeEarnedHTML = `
        <p class="text-rose-700 font-bold text-sm mb-4">Il faut faire un sans-faute (5/5) pour gagner le badge du défi ! Réessaie !</p>
      `;
    }

    container.innerHTML = `
      <div class="text-center py-6">
        <span class="text-6xl block mb-3 animate-bounce">🏆</span>
        <h3 class="text-2xl font-black text-yellow-600 mb-2">Module 4 Terminé !</h3>
        <p class="text-gray-700 font-bold text-lg mb-2">Ton score : ${m4QuizScore} / ${module4Quiz.length}</p>
        ${badgeEarnedHTML}
        <p class="text-indigo-800 font-semibold mb-6">Tu maîtrises l'internet en toute sécurité ! 🚀</p>
        <div class="flex justify-center gap-3 flex-wrap">
          <button onclick="switchModule4Tab('quiz')" class="px-5 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-white font-black rounded-2xl shadow transition text-sm">
            Recommencer le défi 🎯
          </button>
          <button onclick="switchModule4Tab('lesson')" class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-black rounded-2xl shadow transition text-sm">
            Revoir le cours 📖
          </button>
          <button onclick="renderWelcomePage()" class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow transition text-sm">
            Retour aux badges 🏆
          </button>
        </div>
      </div>
    `;
    speakPixo(`Bravo champion ! Tu as terminé le grand défi du module 4 avec un score de ${m4QuizScore} sur ${module4Quiz.length} !`);
    return;
  }

  const q = module4Quiz[m4QuizIndex];
  let html = `
    <div class="bg-yellow-50 border-4 border-yellow-300 p-5 rounded-2xl text-center">
      <div class="flex justify-between items-center mb-3">
        <span class="text-xs font-bold bg-yellow-200 text-yellow-900 px-3 py-1 rounded-full">Question ${m4QuizIndex + 1} sur ${module4Quiz.length}</span>
        <span class="text-2xl">${q.icon}</span>
      </div>
      <h3 class="text-base sm:text-lg font-black text-indigo-900 mb-4">${q.question}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  `;

  q.options.forEach(option => {
    html += `
      <button onclick="checkM4QuizAnswer('${option.replace(/'/g, "\\'")}', '${q.answer.replace(/'/g, "\\'")}')" class="bg-white hover:bg-yellow-100 border-2 border-yellow-300 p-3 rounded-xl font-bold text-indigo-900 text-sm shadow-sm transition transform hover:scale-105">
        ${option}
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

function checkM4QuizAnswer(selected, correct) {
  const container = document.getElementById('m4-quiz-container');
  if (selected === correct) {
    m4QuizScore++;
    speakPixo("Bravo, c'est exact !");
    container.innerHTML = `
      <div class="bg-green-100 border-4 border-green-400 p-6 rounded-2xl text-center">
        <span class="text-5xl block mb-2">🎉</span>
        <h3 class="text-xl font-black text-green-800 mb-1">Bonne réponse !</h3>
        <p class="text-green-700 font-bold mb-4">Tu es incollable !</p>
        <button onclick="nextM4QuizQuestion()" class="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl shadow transition">
          Question suivante ➡️
        </button>
      </div>
    `;
  } else {
    speakPixo("Oups, ce n'est pas la bonne réponse.");
    container.innerHTML = `
      <div class="bg-rose-100 border-4 border-rose-300 p-6 rounded-2xl text-center">
        <span class="text-5xl block mb-2">😅</span>
        <h3 class="text-xl font-black text-rose-800 mb-1">Dommage ! La bonne réponse était : <span class="underline">${correct}</span></h3>
        <button onclick="nextM4QuizQuestion()" class="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-xl shadow transition mt-2">
          Question suivante ➡️
        </button>
      </div>
    `;
  }
}

function nextM4QuizQuestion() {
  m4QuizIndex++;
  renderM4QuizQuestion();
}

// --- BADGES MODULE 4 ---

function awardM4Badge(badgeId) {
  if (!m4Badges.includes(badgeId)) {
    m4Badges.push(badgeId);
    localStorage.setItem('pixo_badges_m4', JSON.stringify(m4Badges));
  }
}