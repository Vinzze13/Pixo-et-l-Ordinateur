// --- DONNÉES PÉDAGOGIQUES ---

const hardwareItems = [
  { id: 'ecran', name: "L'Écran", icon: "🖥️", role: "Affichage", desc: "Il affiche toutes les images, les jeux et les vidéos pour que tu puisses voir ce que tu fais !", tip: "C'est la fenêtre de l'ordinateur !" },
  { id: 'clavier', name: "Le Clavier", icon: "⌨️", role: "Saisie", desc: "Il sert à écrire des lettres, des mots et des chiffres en appuyant sur les touches.", tip: "Regarde bien toutes les touches de l'alphabet !" },
  { id: 'souris', name: "La Souris", icon: "🖱️", role: "Navigation", desc: "Elle te permet de bouger la petite flèche (le curseur) à l'écran et de cliquer sur les objets.", tip: "Glisse-la doucement sur ton tapis !" },
  { id: 'unite', name: "L'Unité Centrale", icon: "📦", role: "Traitement", desc: "C'est la grande boîte qui contient tous les composants magiques pour faire fonctionner l'ordinateur.", tip: "C'est le cœur de la machine !" },
  { id: 'enceintes', name: "Les Haut-parleurs", icon: "🔊", role: "Audio", desc: "Ils permettent d'entendre les musiques, les voix et tous les bruits de l'ordinateur.", tip: "Monte le son en douceur !" },
  { id: 'webcam', name: "La Webcam", icon: "📷", role: "Vidéo", desc: "C'est une petite caméra posée sur l'écran pour voir tes copains ou ta famille en visio !", tip: "Dis bonjour à la caméra !" },
  { id: 'micro', name: "Le Microphone", icon: "🎤", role: "Audio", desc: "Il sert à enregistrer ta voix ou à parler avec tes amis pendant un jeu en réseau.", tip: "Parle bien en face !" },
  { id: 'imprimante', name: "L'Imprimante", icon: "🖨️", role: "Sortie papier", desc: "Elle prend un dessin ou un texte de l'ordinateur et le imprime sur une vraie feuille de papier !", tip: "Magique pour colorier tes dessins !" },
  { id: 'usb', name: "La Clé USB", icon: "💾", role: "Stockage amovible", desc: "Une toute petite boîte pour ranger tes fichiers et les emporter partout dans ta poche.", tip: "Ça contient plein de souvenirs !" }
];

const insideTourItems = [
  { id: 'cpu', name: "Le Processeur (CPU)", icon: "🧠", role: "Le Cerveau", desc: "C'est le super cerveau de l'ordinateur ! Il calcule tout à une vitesse ultra-rapide.", tip: "Il chauffe beaucoup, alors il a un ventilateur pour le rafraîchir !" },
  { id: 'motherboard', name: "La Carte Mère", icon: "🧩", role: "La Ville", desc: "C'est la grande plaque qui relie tous les composants ensemble comme une grande ville avec des routes.", tip: "Tout le monde est branché dessus !" },
  { id: 'ram', name: "La Mémoire RAM", icon: "⚡", role: "Mémoire Vive", desc: "La mémoire rapide ! Elle aide l'ordinateur à réfléchir à ce qu'il fait en ce moment précis.", tip: "Elle s'efface quand on éteint l'ordinateur." },
  { id: 'gpu', name: "La Carte Graphique", icon: "🎮", role: "Affichage 3D", desc: "C'est la spécialiste des beaux graphismes et des jeux 3D pleins de couleurs.", tip: "Elle a ses propres ventilateurs pour décoiffer !" },
  { id: 'hdd', name: "Le Disque Dur / SSD", icon: "🗄️", role: "Stockage Long Terme", desc: "C'est l'armoire magique qui garde tes jeux, tes photos et tes dessins même quand l'ordinateur est éteint.", tip: "Il n'oublie jamais rien !" },
  { id: 'power', name: "L'Alimentation", icon: "🔌", role: "Énergie", desc: "Elle transforme le courant de la prise murale pour donner de l'énergie à toute la machine.", tip: "C'est la source de vie de l'ordinateur !" },
  { id: 'fans', name: "Les Ventilateurs", icon: "🌀", role: "Refroidissement", desc: "Ils soufflent de l'air frais pour empêcher l'ordinateur d'avoir trop chaud quand il travaille dur.", tip: "Ça fait un léger bruit de ventilo !" }
];

const quizQuestions = [
  { question: "Quel composant est le super cerveau de l'ordinateur qui calcule tout ?", answer: "Le Processeur (CPU)", icon: "🧠", options: ["L'Écran", "Le Processeur (CPU)", "La Clé USB", "L'Imprimante"] },
  { question: "Où s'affichent les images, les jeux et les vidéos que tu regardes ?", answer: "L'Écran", icon: "🖥️", options: ["L'Écran", "Le Clavier", "L'Alimentation", "La Carte Mère"] },
  { question: "Quel objet sert à bouger la petite flèche et à cliquer sur l'écran ?", answer: "La Souris", icon: "🖱️", options: ["Le Microphone", "La Souris", "Les Haut-parleurs", "La Webcam"] },
  { question: "Quelle armoire magique garde tes dessins et tes jeux même quand l'ordinateur est éteint ?", answer: "Le Disque Dur / SSD", icon: "🗄️", options: ["La Mémoire RAM", "Le Disque Dur / SSD", "Les Ventilateurs", "Le Clavier"] },
  { question: "Quelle grande plaque relie tous les composants ensemble comme une ville ?", answer: "La Carte Mère", icon: "🧩", options: ["La Carte Mère", "La Clé USB", "L'Imprimante", "Les Haut-parleurs"] }
];

let currentQuizIndex = 0;
let quizScore = 0;
let userBadges = JSON.parse(localStorage.getItem('pixo_badges') || '[]');

// --- AFFICHAGE PRINCIPAL DU MODULE ---

function renderModule1() {
  const main = document.getElementById('main-content');
  
  let html = `
    <div class="flex flex-col items-center justify-center max-w-4xl mx-auto py-2 w-full">
      <div class="bg-white p-6 rounded-3xl shadow-xl border-4 border-green-400 w-full mb-4">
        
        <!-- En-tête du module -->
        <div class="flex items-center justify-between mb-4">
          <button onclick="renderWelcomePage()" class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold text-sm transition">
            ⬅️ Accueil
          </button>
          <h2 class="text-xl sm:text-2xl font-black text-green-800 flex items-center gap-2">
            <span>🖥️</span> Module 1 : Le Matériel
          </h2>
          <!-- Trophées / Badges gagnés -->
          <div class="flex items-center gap-1 bg-yellow-100 px-3 py-1.5 rounded-2xl border-2 border-yellow-300">
            <span class="text-xl">🏆</span>
            <span class="font-black text-yellow-800 text-xs">${userBadges.length} / 3</span>
          </div>
        </div>

        <!-- Onglets principaux du cours -->
        <div class="grid grid-cols-4 gap-2 mb-6">
          <button onclick="switchModuleTab('lesson')" id="m-tab-lesson" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-green-500 text-white shadow-md transition text-center">
            📖 1. Le Cours
          </button>
          <button onclick="switchModuleTab('explore')" id="m-tab-explore" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition text-center">
            🔍 2. Exploration
          </button>
          <button onclick="switchModuleTab('game')" id="m-tab-game" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 transition text-center">
            🎮 3. Le Tri
          </button>
          <button onclick="switchModuleTab('quiz')" id="m-tab-quiz" class="py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition text-center">
            🎯 4. Le Défi
          </button>
        </div>

        <!-- CONTENU 1 : LE COURS -->
        <div id="module-section-lesson" class="space-y-4">
          <div class="bg-green-50 border-2 border-green-200 p-5 rounded-2xl">
            <h3 class="text-lg font-black text-green-900 mb-2 flex items-center gap-2"><span>💡</span> C'est quoi un ordinateur ?</h3>
            <p class="text-gray-700 font-medium text-sm sm:text-base leading-relaxed mb-3">
              Un ordinateur, c'est un super assistant magique composé de deux parties indispensables :
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="bg-white p-4 rounded-xl border border-green-300 shadow-sm">
                <span class="text-2xl block mb-1">🌐</span>
                <h4 class="font-black text-green-800 text-sm">Le Matériel (Hardware)</h4>
                <p class="text-xs text-gray-600 mt-1">Tout ce qu'on peut toucher avec ses mains : l'écran, le clavier, la souris, et l'intérieur de la tour !</p>
              </div>
              <div class="bg-white p-4 rounded-xl border border-green-300 shadow-sm">
                <span class="text-2xl block mb-1">💻</span>
                <h4 class="font-black text-green-800 text-sm">Le Logiciel (Software)</h4>
                <p class="text-xs text-gray-600 mt-1">Tout ce qu'on ne touche pas mais qui s'affiche : les jeux, les fenêtres, les navigateurs internet.</p>
              </div>
            </div>
          </div>

          <div class="bg-indigo-50 border-2 border-indigo-200 p-5 rounded-2xl">
            <h3 class="text-lg font-black text-indigo-900 mb-2 flex items-center gap-2"><span>🔄</span> Comment ça fonctionne ?</h3>
            <p class="text-gray-700 font-medium text-sm leading-relaxed">
              1. Tu donnes un ordre avec la <b>souris</b> ou le <b>clavier</b> (l'entrée).<br>
              2. Le <b>processeur</b> réfléchit très vite dans la tour (le traitement).<br>
              3. L'<b>écran</b> te montre le résultat en couleurs (la sortie) !
            </p>
          </div>

          <div class="text-center pt-2">
            <button onclick="switchModuleTab('explore')" class="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl shadow-lg transition">
              Passer à l'exploration interactive 🚀
            </button>
          </div>
        </div>

        <!-- CONTENU 2 : EXPLORATION -->
        <div id="module-section-explore" class="hidden space-y-4">
          <div class="flex justify-center gap-3 mb-4">
            <button onclick="switchExploreSub('ext')" id="sub-tab-ext" class="px-4 py-2 rounded-xl font-black text-xs bg-green-500 text-white transition">
              🌐 Périphériques (Extérieur)
            </button>
            <button onclick="switchExploreSub('int')" id="sub-tab-int" class="px-4 py-2 rounded-xl font-black text-xs bg-indigo-100 text-indigo-700 transition">
              🔍 Intérieur de la Tour (+)
            </button>
          </div>

          <div id="explore-ext-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
  `;

  hardwareItems.forEach(item => {
    html += `
      <div onclick="selectHardwareItem('ext', '${item.id}')" id="card-ext-${item.id}" class="bg-green-50 hover:bg-green-100 border-2 border-green-300 p-3 rounded-2xl flex flex-col items-center cursor-pointer transition transform hover:scale-105 shadow-sm">
        <span class="text-3xl mb-1">${item.icon}</span>
        <span class="font-black text-green-900 text-xs text-center">${item.name}</span>
        <span class="text-[10px] text-green-600 font-semibold bg-white px-2 py-0.5 rounded-full mt-1">${item.role}</span>
      </div>
    `;
  });

  html += `
          </div>

          <div id="explore-int-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-3 hidden">
  `;

  insideTourItems.forEach(item => {
    html += `
      <div onclick="selectHardwareItem('int', '${item.id}')" id="card-int-${item.id}" class="bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-300 p-3 rounded-2xl flex flex-col items-center cursor-pointer transition transform hover:scale-105 shadow-sm">
        <span class="text-3xl mb-1">${item.icon}</span>
        <span class="font-black text-indigo-900 text-xs text-center">${item.name}</span>
        <span class="text-[10px] text-indigo-600 font-semibold bg-white px-2 py-0.5 rounded-full mt-1">${item.role}</span>
      </div>
    `;
  });

  html += `
          </div>

          <div id="hardware-detail" class="bg-indigo-50 border-2 border-indigo-200 p-4 rounded-2xl text-center mt-4">
            <span class="text-3xl block mb-1">🤖</span>
            <p class="text-indigo-900 font-bold text-sm">
              Clique sur un composant pour que Pixo t'explique son rôle en détail !
            </p>
          </div>
        </div>

        <!-- CONTENU 3 : MINI-JEU DE TRI -->
        <div id="module-section-game" class="hidden space-y-4">
          <div class="bg-purple-50 border-4 border-purple-300 p-5 rounded-2xl text-center">
            <span class="text-4xl block mb-2">🧩</span>
            <h3 class="text-lg font-black text-purple-900 mb-1">Le Jeu du Tri Intelligent</h3>
            <p class="text-gray-700 text-xs sm:text-sm font-semibold mb-4">
              Range chaque élément dans sa bonne maison : à l'extérieur ou à l'intérieur de la tour !
            </p>

            <div id="sorting-game-container">
              <!-- Injecté dynamiquement par JS -->
            </div>
          </div>
        </div>

        <!-- CONTENU 4 : LE DEFI (QUIZ) -->
        <div id="module-section-quiz" class="hidden">
          <div id="quiz-container"></div>
        </div>

      </div>
    </div>
  `;

  main.innerHTML = html;
  speakPixo("Bienvenue dans le Module 1 ! Choisis ton parcours entre le cours, l'exploration, le jeu de tri et le grand défi !");
}

// --- GESTION DES ONGLETS PRINCIPAUX ---

function switchModuleTab(tabName) {
  const lessonSec = document.getElementById('module-section-lesson');
  const exploreSec = document.getElementById('module-section-explore');
  const gameSec = document.getElementById('module-section-game');
  const quizSec = document.getElementById('module-section-quiz');

  const lessonTab = document.getElementById('m-tab-lesson');
  const exploreTab = document.getElementById('m-tab-explore');
  const gameTab = document.getElementById('m-tab-game');
  const quizTab = document.getElementById('m-tab-quiz');

  lessonTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-green-100 text-green-800 hover:bg-green-200 transition text-center";
  exploreTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition text-center";
  gameTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 transition text-center";
  quizTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition text-center";

  lessonSec.classList.add('hidden');
  exploreSec.classList.add('hidden');
  gameSec.classList.add('hidden');
  quizSec.classList.add('hidden');

  if (tabName === 'lesson') {
    lessonSec.classList.remove('hidden');
    lessonTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-green-500 text-white shadow-md transition text-center";
    speakPixo("Lis bien toutes les explications pour devenir incollable sur l'ordinateur !");
  } else if (tabName === 'explore') {
    exploreSec.classList.remove('hidden');
    exploreTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-indigo-600 text-white shadow-md transition text-center";
    speakPixo("Explore le matériel extérieur et les composants secrets à l'intérieur de la tour !");
  } else if (tabName === 'game') {
    gameSec.classList.remove('hidden');
    gameTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-purple-600 text-white shadow-md transition text-center";
    initSortingGame();
  } else if (tabName === 'quiz') {
    quizSec.classList.remove('hidden');
    quizTab.className = "py-2.5 px-1 rounded-2xl font-black text-[11px] sm:text-xs bg-yellow-500 text-white shadow-md transition text-center";
    currentQuizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
  }
}

// --- SOUS-ONGLETS EXPLORATION ---

function switchExploreSub(sub) {
  const extGrid = document.getElementById('explore-ext-grid');
  const intGrid = document.getElementById('explore-int-grid');
  const extSubBtn = document.getElementById('sub-tab-ext');
  const intSubBtn = document.getElementById('sub-tab-int');

  if (sub === 'ext') {
    extGrid.classList.remove('hidden');
    intGrid.classList.add('hidden');
    extSubBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-green-500 text-white transition";
    intSubBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-indigo-100 text-indigo-700 transition";
    speakPixo("Regardons les éléments qu'on voit tous les jours sur le bureau !");
  } else {
    extGrid.classList.add('hidden');
    intGrid.classList.remove('hidden');
    intSubBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-indigo-600 text-white transition";
    intSubBtn.className = "px-4 py-2 rounded-xl font-black text-xs bg-green-100 text-green-700 transition";
    speakPixo("Ouvrons la tour pour explorer les composants cachés !");
  }
}

function selectHardwareItem(type, itemId) {
  let item = (type === 'ext') ? hardwareItems.find(i => i.id === itemId) : insideTourItems.find(i => i.id === itemId);
  if (!item) return;

  hardwareItems.forEach(i => {
    const card = document.getElementById(`card-ext-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  });
  insideTourItems.forEach(i => {
    const card = document.getElementById(`card-int-${i.id}`);
    if (card) card.classList.remove('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  });

  const selectedCard = document.getElementById(`card-${type}-${itemId}`);
  if (selectedCard) {
    selectedCard.classList.add('ring-4', 'ring-yellow-400', 'bg-yellow-50');
  }

  const detailBox = document.getElementById('hardware-detail');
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

// --- MINI-JEU DE TRI INTERACTIF ---

let sortingItemsList = [];
let currentSortItem = null;

function initSortingGame() {
  sortingItemsList = [
    { name: "L'Écran", icon: "🖥️", target: "ext" },
    { name: "Le Processeur", icon: "🧠", target: "int" },
    { name: "La Souris", icon: "🖱️", target: "ext" },
    { name: "La Carte Mère", icon: "🧩", target: "int" },
    { name: "Le Clavier", icon: "⌨️", target: "ext" },
    { name: "Le Disque Dur", icon: "🗄️", target: "int" }
  ];
  nextSortingItem();
}

function nextSortingItem() {
  const container = document.getElementById('sorting-game-container');
  if (!container) return;

  if (sortingItemsList.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-6 rounded-2xl shadow-inner border-2 border-purple-200 text-center">
        <span class="text-5xl block mb-2">🎉</span>
        <h4 class="text-xl font-black text-purple-800 mb-1">Super ! Tu as bien trié tous les objets !</h4>
        <p class="text-gray-600 text-sm mb-4">Tu sais parfaitement reconnaître l'extérieur de l'intérieur !</p>
        <button onclick="initSortingGame()" class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-xl shadow transition">
          Rejouer au tri 🔄
        </button>
      </div>
    `;
    speakPixo("Félicitations ! Tu as réussi le jeu du tri !");
    return;
  }

  currentSortItem = sortingItemsList.pop();
  container.innerHTML = `
    <div class="bg-white p-6 rounded-2xl shadow-md border-2 border-purple-200 mb-4 inline-block">
      <span class="text-5xl block mb-2 animate-bounce">${currentSortItem.icon}</span>
      <h4 class="text-lg font-black text-indigo-900">${currentSortItem.name}</h4>
    </div>
    <p class="text-purple-900 font-bold text-xs mb-3">Où range-t-on cet objet ?</p>
    <div class="flex justify-center gap-4">
      <button onclick="checkSortingChoice('ext')" class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl shadow transition transform hover:scale-105 flex items-center gap-2">
        <span>🌐</span> Extérieur (Bureau)
      </button>
      <button onclick="checkSortingChoice('int')" class="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow transition transform hover:scale-105 flex items-center gap-2">
        <span>🔍</span> Intérieur (Tour)
      </button>
    </div>
  `;
  speakPixo(`Où range-t-on ${currentSortItem.name} ? À l'extérieur ou à l'intérieur de la tour ?`);
}

function checkSortingChoice(choice) {
  if (choice === currentSortItem.target) {
    speakPixo("Bravo, c'est exact !");
    nextSortingItem();
  } else {
    speakPixo("Oups, essaie l'autre côté !");
    alert("Oups ! Ce n'est pas la bonne maison. Essaie l'autre !");
  }
}

// --- GESTION DU QUIZ & DÉBLOCAGE DU BADGE 1 ---

function renderQuizQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (currentQuizIndex >= quizQuestions.length) {
    // Si l'enfant a 4 bonnes réponses ou plus, on débloque officiellement le badge 1 !
    if (quizScore >= 4) {
      unlockBadge(1);
    }

    container.innerHTML = `
      <div class="text-center py-6">
        <span class="text-6xl block mb-3 animate-bounce">🏆</span>
        <h3 class="text-2xl font-black text-yellow-600 mb-2">Défi terminé !</h3>
        <p class="text-gray-700 font-bold text-lg mb-4">Ton score : ${quizScore} / ${quizQuestions.length}</p>
        ${quizScore >= 4 ? '<p class="text-emerald-600 font-black text-base mb-4 animate-pulse">✨ Incroyable ! Tu as gagné et illuminé ton Badge Matériel sur l\'accueil ! 🏅</p>' : '<p class="text-rose-600 font-bold text-sm mb-4">Encore un petit effort (il faut au moins 4/5) pour gagner le badge ! 💪</p>'}
        <div class="flex justify-center gap-3">
          <button onclick="switchModuleTab('lesson')" class="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl shadow transition text-sm">
            Revoir le cours 📖
          </button>
          <button onclick="switchModuleTab('explore')" class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-black rounded-2xl shadow transition text-sm">
            Réexplorer 🔍
          </button>
        </div>
      </div>
    `;
    speakPixo(`Bravo champion ! Tu as terminé le défi avec un score de ${quizScore} sur ${quizQuestions.length} !`);
    return;
  }

  const q = quizQuestions[currentQuizIndex];
  
  let html = `
    <div class="bg-yellow-50 border-4 border-yellow-300 p-5 rounded-2xl text-center">
      <div class="flex justify-between items-center mb-3">
        <span class="text-xs font-bold bg-yellow-200 text-yellow-900 px-3 py-1 rounded-full">Question ${currentQuizIndex + 1} sur ${quizQuestions.length}</span>
        <span class="text-2xl">${q.icon}</span>
      </div>
      <h3 class="text-base sm:text-lg font-black text-indigo-900 mb-4">${q.question}</h3>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  `;

  q.options.forEach(option => {
    html += `
      <button onclick="checkQuizAnswer('${option.replace(/'/g, "\\'")}', '${q.answer.replace(/'/g, "\\'")}')" class="bg-white hover:bg-yellow-100 border-2 border-yellow-300 p-3 rounded-xl font-bold text-indigo-900 text-sm shadow-sm transition transform hover:scale-105">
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

function checkQuizAnswer(selected, correct) {
  const container = document.getElementById('quiz-container');
  if (selected === correct) {
    quizScore++;
    speakPixo("Bravo, c'est exact !");
    container.innerHTML = `
      <div class="bg-green-100 border-4 border-green-400 p-6 rounded-2xl text-center">
        <span class="text-5xl block mb-2">🎉</span>
        <h3 class="text-xl font-black text-green-800 mb-1">Bonne réponse !</h3>
        <p class="text-green-700 font-bold mb-4">Tu es trop fort(e) !</p>
        <button onclick="nextQuizQuestion()" class="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl shadow transition">
          Question suivante ➡️
        </button>
      </div>
    `;
  } else {
    speakPixo("Oups, ce n'est pas tout à fait ça. Continue tes efforts !");
    container.innerHTML = `
      <div class="bg-rose-100 border-4 border-rose-300 p-6 rounded-2xl text-center">
        <span class="text-5xl block mb-2">😅</span>
        <h3 class="text-xl font-black text-rose-800 mb-1">Dommage ! La bonne réponse était : <span class="underline">${correct}</span></h3>
        <button onclick="nextQuizQuestion()" class="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-xl shadow transition mt-2">
          Question suivante ➡️
        </button>
      </div>
    `;
  }
}

function nextQuizQuestion() {
  currentQuizIndex++;
  renderQuizQuestion();
}