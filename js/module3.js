// --- DONNÉES PÉDAGOGIQUES MODULE 3 ---

const softwareItems = [
  { id: 'os', name: "Le Système d'Exploitation", icon: "🪟", role: "Le Chef d'Orchestre", desc: "C'est le programme principal (comme Windows ou macOS) qui réveille l'ordinateur et gère tous les autres logiciels.", tip: "Sans lui, l'écran resterait noir !" },
  { id: 'browser_sw', name: "Le Navigateur Web", icon: "🌐", role: "Voyage", desc: "Un logiciel pour explorer Internet, regarder des vidéos et chercher des informations.", tip: "Tape ton site préféré dedans !" },
  { id: 'game_sw', name: "Les Jeux Vidéo", icon: "🎮", role: "Divertissement", desc: "Des programmes interactifs créés pour s'amuser, résoudre des énigmes et relever des défis.", tip: "Attention à bien chronométrer ton temps de jeu !" },
  { id: 'draw_sw', name: "Le Logiciel de Dessin", icon: "🎨", role: "Création", desc: "Il te permet de peindre, de colorier et de créer de magnifiques œuvres d'art avec des pinceaux magiques.", tip: "Exprime toute ta créativité !" }
];

const fileItems = [
  { id: 'folder', name: "Le Dossier", icon: "📁", role: "La Boîte de Rangement", desc: "C'est comme une vraie pochette en carton sur ton bureau pour ranger tes dessins et tes fichiers par thèmes.", tip: "Donne-leur des noms clairs pour les retrouver !" },
  { id: 'image_file', name: "Le Fichier Image", icon: "🖼️", role: "Photo / Dessin", desc: "Un fichier qui contient une image ou un dessin (souvent qui se termine par .png ou .jpg).", tip: "Idéal pour garder tes photos de vacances !" },
  { id: 'text_file', name: "Le Fichier Texte", icon: "📄", role: "Écriture", desc: "Un document où l'on écrit des histoires, des poèmes ou des listes de courses.", tip: "Le clavier sert à le remplir !" },
  { id: 'trash', name: "La Corbeille", icon: "🗑️", role: "Nettoyage", desc: "Le bac où l'on jette les vieux fichiers dont on n'a plus du tout besoin.", tip: "Tu peux la vider pour faire un grand ménage !" }
];

const module3Quiz = [
  { question: "Quel logiciel est le chef d'orchestre qui réveille l'ordinateur au démarrage ?", answer: "Le Système d'Exploitation", icon: "🪟", options: ["La Souris", "Le Système d'Exploitation", "L'Imprimante", "Le Clavier"] },
  { question: "À quoi sert un dossier (l'icône avec un dossier jaune) ?", answer: "À ranger ses fichiers et ses dessins", icon: "📁", options: ["À faire du bruit", "À ranger ses fichiers et ses dessins", "À nettoyer l'écran", "À se connecter à Internet"] },
  { question: "Où vont les fichiers et les dessins que l'on jette à la poubelle ?", answer: "Dans la corbeille", icon: "🗑️", options: ["Dans la cuisine", "Sur le clavier", "Dans la corbeille", "Dans l'imprimante"] },
  { question: "Quel type de fichier contient une photo ou un dessin coloré ?", answer: "Le Fichier Image", icon: "🖼️", options: ["Le Fichier Texte", "Le Fichier Image", "La Clé USB", "Le Processeur"] },
  { question: "Quel logiciel utilise-t-on pour explorer Internet et regarder des vidéos en ligne ?", answer: "Le Navigateur Web", icon: "🌐", options: ["Le Navigateur Web", "La Corbeille", "Le Fichier Texte", "Le Dossier"] } // <- Question supplémentaire ajoutée
];

let m3QuizIndex = 0;
let m3QuizScore = 0;
let m3Badges = JSON.parse(localStorage.getItem('pixo_badges_m3') || '[]');

// --- AFFICHAGE PRINCIPAL DU MODULE 3 ---

function renderModule3() {
  const main = document.getElementById('main-content');
  
  let html = `
    <div class="flex flex-col items-center justify-center max-w-4xl mx-auto py-2 w-full">
      <div class="bg-white p-6 rounded-3xl shadow-xl border-4 border-purple-400 w-full mb-4">
        
        <!-- En-tête du module -->
        <div class="flex items-center justify-between mb-4">
          <button onclick="renderWelcomePage()" class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold text-sm transition">
            ⬅️ Accueil
          </button>
          <h2 class="text-xl sm:text-2xl font-black text-purple-800 flex items-center gap-2">
            <span>💻</span> Module 3 : Logiciels & Fichiers
          </h2>
          <div class="flex items-center gap-1 bg-yellow-100 px-3 py-1.5 rounded-2xl border-2 border-yellow-300">
            <span class="text-xl">🏆</span>
            <span class="font-black text-yellow-800 text-xs">${m3Badges.length} / 3</span>
          </div>
        </div>

        <!-- Onglets principaux -->
        <div class="grid grid-cols-4 gap-2 mb-6">
          <button onclick="switchModule3Tab('lesson')" id="m3-tab-lesson" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-600 text-white shadow-md transition text-center">
            📖 1. Le Cours
          </button>
          <button onclick="switchModule3Tab('explore')" id="m3-tab-explore" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition text-center">
            🔍 2. Exploration
          </button>
          <button onclick="switchModule3Tab('game')" id="m3-tab-game" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-blue-100 text-blue-800 hover:bg-blue-200 transition text-center">
            🎮 3. Le Rangement
          </button>
          <button onclick="switchModule3Tab('quiz')" id="m3-tab-quiz" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition text-center">
            🎯 4. Le Défi
          </button>
        </div>

        <!-- SECTION 1 : LE COURS -->
        <div id="m3-section-lesson" class="space-y-4">
          <div class="bg-purple-50 border-2 border-purple-200 p-5 rounded-2xl">
            <h3 class="text-lg font-black text-purple-900 mb-2 flex items-center gap-2"><span>💻</span> C'est quoi un Logiciel ?</h3>
            <p class="text-gray-700 font-medium text-sm sm:text-base leading-relaxed mb-3">
              Le matériel, c'est ce qu'on touche (la tour, l'écran). Le logiciel, c'est tout ce qui vit à l'intérieur de l'écran : les programmes, les jeux, les applications de dessin et les navigateurs internet !
            </p>
          </div>

          <div class="bg-indigo-50 border-2 border-indigo-200 p-5 rounded-2xl">
            <h3 class="text-lg font-black text-indigo-900 mb-2 flex items-center gap-2"><span>📁</span> Comment s'organise le Bureau ?</h3>
            <p class="text-gray-700 text-sm space-y-2 font-medium">
              Sur ton bureau d'ordinateur, tu trouves des <b>icônes</b>. Pour ne pas perdre tes affaires, tu ranges tes créations dans des <b>dossiers</b>. Et si tu n'as plus besoin d'un fichier, direction la <b>corbeille</b> !
            </p>
          </div>

          <div class="text-center pt-2">
            <button onclick="switchModule3Tab('explore')" class="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-lg transition">
              Explorer les logiciels et dossiers 🚀
            </button>
          </div>
        </div>

        <!-- SECTION 2 : EXPLORATION -->
        <div id="m3-section-explore" class="hidden space-y-4">
          <div class="flex justify-center gap-3 mb-4">
            <button onclick="switchM3ExploreSub('sw')" id="sub-m3-sw" class="px-4 py-2 rounded-xl font-black text-xs bg-purple-600 text-white transition">
              💻 Les Logiciels
            </button>
            <button onclick="switchM3ExploreSub('files')" id="sub-m3-files" class="px-4 py-2 rounded-xl font-black text-xs bg-indigo-100 text-indigo-700 transition">
              📁 Fichiers & Bureau
            </button>
          </div>

          <!-- Grille Logiciels -->
          <div id="m3-grid-sw" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  `;

  softwareItems.forEach(item => {
    html += `
      <div onclick="selectM3Item('sw', '${item.id}')" id="m3-card-sw-${item.id}" class="bg-purple-50 hover:bg-purple-100 border-2 border-purple-300 p-4 rounded-2xl flex items-center gap-3 cursor-pointer transition shadow-sm">
        <span class="text-3xl">${item.icon}</span>
        <div>
          <h4 class="font-black text-purple-900 text-sm">${item.name}</h4>
          <span class="text-[10px] text-purple-600 font-semibold bg-white px-2 py-0.5 rounded-full">${item.role}</span>
        </div>
      </div>
    `;
  });

  html += `
          </div>

          <!-- Grille Fichiers (cachée) -->
          <div id="m3-grid-files" class="grid grid-cols-1 sm:grid-cols-2 gap-3 hidden">
  `;

  fileItems.forEach(item => {
    html += `
      <div onclick="selectM3Item('files', '${item.id}')" id="m3-card-files-${item.id}" class="bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-300 p-4 rounded-2xl flex items-center gap-3 cursor-pointer transition shadow-sm">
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

          <!-- Zone Detail -->
          <div id="m3-detail-box" class="bg-purple-50 border-2 border-purple-200 p-4 rounded-2xl text-center mt-4">
            <span class="text-3xl block mb-1">🤖</span>
            <p class="text-purple-900 font-bold text-sm">
              Clique sur un élément pour que Pixo t'explique comment il fonctionne !
            </p>
          </div>
        </div>

        <!-- SECTION 3 : MINI-JEU DE RANGEMENT -->
        <div id="m3-section-game" class="hidden space-y-4">
          <div class="bg-blue-50 border-4 border-blue-300 p-5 rounded-2xl text-center">
            <span class="text-4xl block mb-2">📦</span>
            <h3 class="text-lg font-black text-blue-900 mb-1">Le Jeu du Rangement de Bureau</h3>
            <p class="text-gray-700 text-xs sm:text-sm font-semibold mb-4">
              Aide Pixo à trier les éléments : est-ce un Logiciel ou un Fichiers/Dossier ?
            </p>
            <div id="m3-game-container"></div>
          </div>
        </div>

        <!-- SECTION 4 : LE DEFI (QUIZ) -->
        <div id="m3-section-quiz" class="hidden">
          <div id="m3-quiz-container"></div>
        </div>

      </div>
    </div>
  `;

  main.innerHTML = html;
  speakPixo("Bienvenue dans le Module 3 ! Découvre les logiciels et apprends à ranger ton bureau avec Pixo !");
}

// --- GESTION DES ONGLETS PRINCIPAUX ---

function switchModule3Tab(tabName) {
  const lessonSec = document.getElementById('m3-section-lesson');
  const exploreSec = document.getElementById('m3-section-explore');
  const gameSec = document.getElementById('m3-section-game');
  const quizSec = document.getElementById('m3-section-quiz');

  const lessonTab = document.getElementById('m3-tab-lesson');
  const exploreTab = document.getElementById('m3-tab-explore');
  const gameTab = document.getElementById('m3-tab-game');
  const quizTab = document.getElementById('m3-tab-quiz');

  lessonTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-100 text-purple-800 hover:bg-purple-200 transition text-center";
  exploreTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition text-center";
  gameTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-blue-100 text-blue-800 hover:bg-blue-200 transition text-center";
  quizTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition text-center";

  lessonSec.classList.add('hidden');
  exploreSec.classList.add('hidden');
  gameSec.classList.add('hidden');
  quizSec.classList.add('hidden');

  if (tabName === 'lesson') {
    lessonSec.classList.remove('hidden');
    lessonTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-600 text-white shadow-md transition text-center";
    speakPixo("Lis bien le cours pour comprendre la différence entre matériel et logiciel !");
  } else if (tabName === 'explore') {
    exploreSec.classList.remove('hidden');
    exploreTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-600 text-white shadow-md transition text-center";
    speakPixo("Explore les logiciels et les dossiers de l'ordinateur !");
  } else if (tabName === 'game') {
    gameSec.classList.remove('hidden');
    gameTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-blue-600 text-white shadow-md transition text-center";
    initM3Game();
  } else if (tabName === 'quiz') {
    quizSec.classList.remove('hidden');
    quizTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-500 text-white shadow-md transition text-center";
    m3QuizIndex = 0;
    m3QuizScore = 0;
    renderM3QuizQuestion();
  }
}

// --- SOUS-ONGLETS EXPLORATION ---

function switchM3ExploreSub(sub) {
  const swGrid = document.getElementById('m3-grid-sw');
  const filesGrid = document.getElementById('m3-grid-files');
  const swBtn = document.getElementById('sub-m3-sw');
  const filesBtn = document.getElementById('sub-m3-files');

  if (sub === 'sw') {
    swGrid.classList.remove('hidden');
    filesGrid.classList.add('hidden');
    swBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-purple-600 text-white transition";
    filesBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-indigo-100 text-indigo-700 transition";
    speakPixo("Découvre les logiciels qui font vivre l'écran !");
  } else {
    swGrid.classList.add('hidden');
    filesGrid.classList.remove('hidden');
    filesBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-indigo-600 text-white transition";
    swBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-purple-100 text-purple-700 transition";
    speakPixo("Découvre comment ranger tes fichiers et tes dossiers sur le bureau !");
  }
}

function selectM3Item(type, itemId) {
  let item = (type === 'sw') ? softwareItems.find(i => i.id === itemId) : fileItems.find(i => i.id === itemId);
  if (!item) return;

  softwareItems.forEach(i => {
    const card = document.getElementById(`m3-card-sw-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  });
  fileItems.forEach(i => {
    const card = document.getElementById(`m3-card-files-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  });

  const selectedCard = document.getElementById(`m3-card-${type}-${itemId}`);
  if (selectedCard) {
    selectedCard.classList.add('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  }

  const detailBox = document.getElementById('m3-detail-box');
  if (detailBox) {
    detailBox.innerHTML = `
      <div class="flex items-center justify-center gap-2 mb-2">
        <span class="text-3xl">${item.icon}</span>
        <h3 class="text-lg font-black text-purple-900">${item.name}</h3>
        <span class="text-xs bg-white px-2 py-0.5 rounded-full font-bold text-purple-600 shadow-sm">${item.role}</span>
      </div>
      <p class="text-gray-700 font-medium text-base mb-2">${item.desc}</p>
      <p class="text-xs text-purple-600 font-bold bg-white py-1 px-3 rounded-full inline-block shadow-inner">
        💡 Astuce de Pixo : ${item.tip}
      </p>
    `;
  }

  speakPixo(`${item.name}. ${item.desc}`);
}

// --- MINI-JEU DE RANGEMENT ---

const m3GameItemsList = [
  { name: "Le Système d'Exploitation", icon: "🪟", target: "sw" },
  { name: "Le Dossier de Dessins", icon: "📁", target: "file" },
  { name: "Le Logiciel de Dessin", icon: "🎨", target: "sw" },
  { name: "La Corbeille", icon: "🗑️", target: "file" },
  { name: "Le Jeu Vidéo", icon: "🎮", target: "sw" },
  { name: "Le Fichier Texte", icon: "📄", target: "file" }
];

let m3CurrentGameQueue = [];
let m3CurrentSortItem = null;

function initM3Game() {
  m3CurrentGameQueue = [...m3GameItemsList];
  nextM3GameItem();
}

function nextM3GameItem() {
  const container = document.getElementById('m3-game-container');
  if (!container) return;

  if (m3CurrentGameQueue.length === 0) {
    awardM3Badge('game');
    container.innerHTML = `
      <div class="bg-white p-6 rounded-2xl shadow-inner border-2 border-blue-200 text-center">
        <span class="text-5xl block mb-2">🎉</span>
        <h4 class="text-xl font-black text-blue-800 mb-1">Bravo ! Tu as gagné le Badge du Bureau Pro !</h4>
        <p class="text-gray-600 text-sm mb-4">Tu sais parfaitement ranger tes logiciels et tes fichiers.</p>
        <button onclick="initM3Game()" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl shadow transition">
          Rejouer au rangement 🔄
        </button>
      </div>
    `;
    speakPixo("Félicitations ! Tu as gagné le badge du bureau propre pour le module 3 !");
    return;
  }

  m3CurrentSortItem = m3CurrentGameQueue.pop();
  container.innerHTML = `
    <div class="bg-white p-6 rounded-2xl shadow-md border-2 border-blue-200 mb-4 inline-block">
      <span class="text-5xl block mb-2 animate-bounce">${m3CurrentSortItem.icon}</span>
      <h4 class="text-lg font-black text-indigo-900">${m3CurrentSortItem.name}</h4>
    </div>
    <p class="text-blue-900 font-bold text-xs mb-3">Est-ce un Logiciel ou un Fichier / Dossier ?</p>
    <div class="flex justify-center gap-4">
      <button onclick="checkM3SortingChoice('sw')" class="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow transition transform hover:scale-105 flex items-center gap-2">
        <span>💻</span> Logiciel
      </button>
      <button onclick="checkM3SortingChoice('file')" class="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow transition transform hover:scale-105 flex items-center gap-2">
        <span>📁</span> Fichier / Dossier
      </button>
    </div>
  `;
  speakPixo(`Est-ce que ${m3CurrentSortItem.name} est un logiciel ou un fichier ?`);
}

function checkM3SortingChoice(choice) {
  if (choice === m3CurrentSortItem.target) {
    speakPixo("Bravo, c'est exact !");
    nextM3GameItem();
  } else {
    speakPixo("Oups, essaie l'autre catégorie !");
    alert("Oups ! Ce n'est pas la bonne catégorie. Essaie l'autre !");
  }
}

// --- GESTION DU QUIZ ---

function renderM3QuizQuestion() {
  const container = document.getElementById('m3-quiz-container');
  if (!container) return;

  if (m3QuizIndex >= module3Quiz.length) {
    let badgeEarnedHTML = "";
    
    // Condition : toutes les réponses doivent être justes pour débloquer le badge du quiz
    if (m3QuizScore === module3Quiz.length) {
      awardM3Badge('quiz');
      // Déblocage global du badge 3 de l'application principale
      if (typeof unlockBadge === 'function') {
        unlockBadge(3);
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
        <h3 class="text-2xl font-black text-yellow-600 mb-2">Module 3 Terminé !</h3>
        <p class="text-gray-700 font-bold text-lg mb-2">Ton score : ${m3QuizScore} / ${module3Quiz.length}</p>
        ${badgeEarnedHTML}
        <p class="text-indigo-800 font-semibold mb-6">Tu es un pro des logiciels et du bureau ! 🚀</p>
        <div class="flex justify-center gap-3 flex-wrap">
          <button onclick="switchModule3Tab('quiz')" class="px-5 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-white font-black rounded-2xl shadow transition text-sm">
            Recommencer le défi 🎯
          </button>
          <button onclick="switchModule3Tab('lesson')" class="px-5 py-2.5 bg-purple-500 hover:bg-purple-600 text-white font-black rounded-2xl shadow transition text-sm">
            Revoir le cours 📖
          </button>
          <button onclick="renderWelcomePage()" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow transition text-sm">
            Retour aux badges 🏆
          </button>
        </div>
      </div>
    `;
    speakPixo(`Bravo champion ! Tu as terminé le grand défi du module 3 avec un score de ${m3QuizScore} sur ${module3Quiz.length} !`);
    return;
  }

  const q = module3Quiz[m3QuizIndex];
  let html = `
    <div class="bg-yellow-50 border-4 border-yellow-300 p-5 rounded-2xl text-center">
      <div class="flex justify-between items-center mb-3">
        <span class="text-xs font-bold bg-yellow-200 text-yellow-900 px-3 py-1 rounded-full">Question ${m3QuizIndex + 1} sur ${module3Quiz.length}</span>
        <span class="text-2xl">${q.icon}</span>
      </div>
      <h3 class="text-base sm:text-lg font-black text-indigo-900 mb-4">${q.question}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  `;

  q.options.forEach(option => {
    html += `
      <button onclick="checkM3QuizAnswer('${option.replace(/'/g, "\\'")}', '${q.answer.replace(/'/g, "\\'")}')" class="bg-white hover:bg-yellow-100 border-2 border-yellow-300 p-3 rounded-xl font-bold text-indigo-900 text-sm shadow-sm transition transform hover:scale-105">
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

function checkM3QuizAnswer(selected, correct) {
  const container = document.getElementById('m3-quiz-container');
  if (selected === correct) {
    m3QuizScore++;
    speakPixo("Bravo, c'est exact !");
    container.innerHTML = `
      <div class="bg-green-100 border-4 border-green-400 p-6 rounded-2xl text-center">
        <span class="text-5xl block mb-2">🎉</span>
        <h3 class="text-xl font-black text-green-800 mb-1">Bonne réponse !</h3>
        <p class="text-green-700 font-bold mb-4">Tu es incollable !</p>
        <button onclick="nextM3QuizQuestion()" class="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl shadow transition">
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
        <button onclick="nextM3QuizQuestion()" class="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-xl shadow transition mt-2">
          Question suivante ➡️
        </button>
      </div>
    `;
  }
}

function nextM3QuizQuestion() {
  m3QuizIndex++;
  renderM3QuizQuestion();
}

// --- BADGES MODULE 3 ---

function awardM3Badge(badgeId) {
  if (!m3Badges.includes(badgeId)) {
    m3Badges.push(badgeId);
    localStorage.setItem('pixo_badges_m3', JSON.stringify(m3Badges));
  }
}