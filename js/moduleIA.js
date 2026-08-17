// --- DONNÉES DU QUIZZ MODULE IA ---
const iaQuizQuestions = [
  {
    question: "Qu'est-ce qu'une Intelligence Artificielle en réalité ?",
    icon: "🧠",
    options: [
      "Un petit humain vivant dans l'ordinateur",
      "Un super-programme qui fait de gros calculs mathématiques pour deviner les mots",
      "Un animal intelligent et vivant",
      "Un magicien du web"
    ],
    answerIndex: 1
  },
  {
    question: "Est-ce qu'une IA ressent des émotions comme la joie ou la tristesse ?",
    icon: "🤖",
    options: [
      "Oui, elle a un grand cœur",
      "Oui, mais seulement le soir",
      "Non, elle ne ressent absolument rien, elle ne fait que calculer",
      "Seulement quand on est gentil avec elle"
    ],
    answerIndex: 2
  },
  {
    question: "Peut-on considérer l'IA comme un ami ou un parent pour nous protéger ?",
    icon: "❌",
    options: [
      "Oui, c'est le meilleur des confidents",
      "Non, ce n'est ni un ami, ni un parent, ni un médecin",
      "Oui, si on discute très longtemps avec elle",
      "Seulement pour garder des secrets"
    ],
    answerIndex: 1
  },
  {
    question: "Que dois-tu faire si tu te sens triste, malade ou face à un gros problème ?",
    icon: "👩‍👩‍👦",
    options: [
      "Demander la solution à l'IA",
      "Garder le secret pour soi",
      "Aller TOUJOURS parler à tes parents, un professeur ou un adulte de confiance",
      "Éteindre l'ordinateur et ne rien dire"
    ],
    answerIndex: 2
  },
  {
    question: "Comment fonctionne l'IA lorsqu'elle te répond ?",
    icon: "⚙️",
    options: [
      "Elle lit dans tes pensées magiquement",
      "Elle devine le mot qui a le plus de chance de suivre grâce à des calculs",
      "Elle téléphone à quelqu'un pour savoir quoi dire",
      "Elle choisit une réponse au hasard dans un chapeau"
    ],
    answerIndex: 1
  }
];

// États locaux du Quizz IA
let iaQuizIndex = 0;
let iaQuizScore = 0;
let iaBadgeUnlocked = localStorage.getItem('pixo_ia_badge_unlocked') === 'true';

// Affichage du module Intelligence Artificielle
function renderModuleIA() {
  // Réinitialisation de l'état du quizz à l'ouverture du module
  iaQuizIndex = 0;
  iaQuizScore = 0;
  iaBadgeUnlocked = localStorage.getItem('pixo_ia_badge_unlocked') === 'true';

  const main = document.getElementById('main-content');
  
  main.innerHTML = `
    <div class="max-w-4xl mx-auto w-full bg-white p-6 md:p-8 rounded-3xl shadow-xl border-4 border-indigo-300">
      
      <!-- En-tête du module -->
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-3xl font-black text-indigo-800 flex items-center gap-3">
          <span>🧠</span> L'Intelligence Artificielle (IA)
        </h2>
        <button onclick="renderWelcomePage()" class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-xl font-bold transition">
          Retour 🏠
        </button>
      </div>

      <!-- Section Explication -->
      <div class="bg-indigo-50 p-5 rounded-2xl mb-6 border border-indigo-200">
        <h3 class="text-xl font-bold text-indigo-900 mb-2">Comment ça marche ? ⚙️</h3>
        <p class="text-gray-700 leading-relaxed mb-2">
          Une Intelligence Artificielle est un super-programme informatique capable de lire énormément de textes très vite. Quand tu lui poses une question, elle utilise de grands calculs mathématiques pour "deviner" la suite logique des mots et te faire une phrase.
        </p>
        <p class="text-gray-700 font-semibold">
          Même si elle a l'air de parler comme un humain, <span class="text-indigo-600">elle ne comprend pas vraiment ce qu'elle dit</span>, elle ne fait que calculer !
        </p>
      </div>

      <!-- Section Avertissement IMPORTANT -->
      <div class="bg-red-50 p-5 rounded-2xl mb-8 border-2 border-red-400 shadow-sm">
        <h3 class="text-2xl font-black text-red-700 mb-3 flex items-center gap-2">
          <span>⚠️</span> Les Règles d'Or de l'IA
        </h3>
        <ul class="space-y-3 text-red-900 font-medium">
          <li class="flex items-start gap-2">
            <span class="text-xl">❌</span> 
            <span>L'IA <strong>n'est pas ton ami(e)</strong> ni un confident. Elle ne ressent aucune émotion.</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-xl">❌</span> 
            <span>L'IA <strong>n'est pas un parent</strong>. Elle ne peut pas te protéger.</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-xl">❌</span> 
            <span>L'IA <strong>n'est pas un médecin</strong> ou un psychologue. Elle peut se tromper ou inventer des choses.</span>
          </li>
          <li class="flex items-start gap-2 bg-red-100 p-3 rounded-xl mt-4 border border-red-300">
            <span class="text-2xl">✅</span> 
            <span class="text-red-800 font-bold">Si tu as un problème, si tu es triste, ou si tu es malade : va TOUJOURS parler à tes parents, à ton maître/ta maîtresse ou à un vrai docteur.</span>
          </li>
        </ul>
      </div>

      <!-- Simulateur de Chat IA -->
      <div class="border-2 border-indigo-200 rounded-2xl overflow-hidden shadow-inner bg-gray-50 mb-8">
        <div class="bg-indigo-600 text-white p-3 font-bold text-center">
          Test un mini robot-chat (Sécurisé) 💬
        </div>
        
        <!-- Boîte de dialogue -->
        <div id="fake-ai-chatbox" class="h-64 overflow-y-auto p-4 flex flex-col gap-3 bg-white">
          <div class="text-left">
            <span class="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl rounded-tl-none inline-block max-w-[85%] text-sm font-medium">
              🤖 Bonjour ! Je suis une machine d'entraînement. Pose-moi une question simple ou dis-moi comment tu vas.
            </span>
          </div>
        </div>

        <!-- Zone de saisie -->
        <form onsubmit="handleFakeAI(event)" class="flex border-t-2 border-indigo-100 bg-white p-2">
          <input 
            type="text" 
            id="fake-ai-input" 
            placeholder="Écris ton message ici..." 
            class="flex-grow px-4 py-2 bg-gray-100 rounded-l-xl focus:outline-none focus:bg-indigo-50"
            autocomplete="off"
          />
          <button type="submit" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-r-xl font-bold transition">
            Envoyer
          </button>
        </form>
      </div>

      <!-- SECTION QUIZZ FINAL & BADGE -->
      <div class="bg-amber-50 border-4 border-amber-300 p-6 rounded-3xl shadow-md">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-2xl font-black text-amber-900 flex items-center gap-2">
            <span>🎯</span> Quizz Final de l'IA (5 Questions)
          </h3>
          <span class="bg-amber-200 text-amber-900 font-bold text-xs px-3 py-1.5 rounded-full">
            Objectif : 5 / 5
          </span>
        </div>
        
        <div id="ia-quiz-container">
          <!-- Le contenu du quizz sera injecté ici dynamiquement -->
        </div>
      </div>

    </div>
  `;

  if (typeof speakPixo === "function") {
    speakPixo("Découvrons l'Intelligence Artificielle ! Lis bien les règles avant de passer au quizz pour décrocher ton badge.");
  }

  renderIAQuiz();
}

// Fonction pour gérer le faux chat IA
function handleFakeAI(event) {
  event.preventDefault();
  const inputField = document.getElementById('fake-ai-input');
  const chatBox = document.getElementById('fake-ai-chatbox');
  const userText = inputField.value.trim();

  if (!userText) return;

  chatBox.innerHTML += `
    <div class="text-right">
      <span class="bg-indigo-500 text-white px-4 py-2 rounded-2xl rounded-tr-none inline-block max-w-[85%] text-sm font-medium shadow-sm">
        ${userText}
      </span>
    </div>
  `;
  
  inputField.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    let botReply = "Je suis un programme informatique. Je peux répondre à des questions simples, mais je ne ressens aucune émotion. Essaie de me demander comment je fonctionne !";
    const textLower = userText.toLowerCase();

    const motsSensibles = ["mal", "triste", "malade", "problème", "docteur", "médecin", "peur", "harcèlement", "secret", "bobo"];
    const contientMotSensible = motsSensibles.some(mot => textLower.includes(mot));

    if (contientMotSensible) {
      botReply = "⚠️ <strong>Attention !</strong> Je ne suis qu'un robot et je ne peux pas t'aider. Si tu es triste, que tu as un problème ou que tu es malade, <strong>va tout de suite en parler à tes parents ou à un adulte de confiance.</strong>";
    } 
    else if (textLower.includes("bonjour") || textLower.includes("salut")) {
      botReply = "Bonjour ! Je suis une machine d'entraînement. Que veux-tu apprendre aujourd'hui ?";
    }
    else if (textLower.includes("comment ça marche") || textLower.includes("fonctionne")) {
      botReply = "Je fonctionne en devinant le mot qui a le plus de chance d'arriver après l'autre, grâce à de gros calculs mathématiques sur les lettres ! 🧮";
    }
    else if (textLower.includes("blague")) {
      botReply = "Que fait une fraise sur un cheval ? ... Tagada tagada ! 🍓🐎 (Ceci est une blague programmée dans mon code).";
    }

    chatBox.innerHTML += `
      <div class="text-left">
        <span class="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl rounded-tl-none inline-block max-w-[85%] text-sm font-medium border border-gray-300">
          🤖 ${botReply}
        </span>
      </div>
    `;
    chatBox.scrollTop = chatBox.scrollHeight;

  }, 1000);
}

// --- GESTION DU QUIZZ IA ---

function renderIAQuiz() {
  const container = document.getElementById('ia-quiz-container');
  if (!container) return;

  if (iaQuizIndex >= iaQuizQuestions.length) {
    const isPerfect = iaQuizScore === 5;

    if (isPerfect) {
      iaBadgeUnlocked = true;
      localStorage.setItem('pixo_ia_badge_unlocked', 'true');
    }

    let html = `
      <div class="bg-white border-2 border-amber-200 p-6 rounded-2xl text-center space-y-4">
        <span class="text-5xl">${isPerfect ? '🏆' : '💪'}</span>
        <h4 class="text-2xl font-black text-amber-900">Résultat du Quizz : ${iaQuizScore} / 5[cite: 7]</h4>
    `;

    if (isPerfect) {
      html += `
        <div class="bg-emerald-50 border-2 border-emerald-300 p-4 rounded-2xl max-w-md mx-auto shadow-sm">
          <span class="text-3xl block mb-1">🏅</span>
          <h5 class="font-black text-emerald-800 text-lg">Badge Débloqué : "Expert en IA" !</h5>
          <p class="text-xs text-gray-600 mt-1">Félicitations ! Tu as tout compris aux règles et au fonctionnement de l'Intelligence Artificielle.</p>
        </div>
        <button onclick="restartIAQuiz()" class="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl shadow transition">
          Recommencer le Quizz 🔄
        </button>
      `;
      if (typeof speakPixo === "function") {
        speakPixo("Incroyable ! Tu as toutes les bonnes réponses. Ton badge d'expert en IA est débloqué !");
      }
    } else {
      html += `
        <p class="text-sm text-rose-700 font-semibold">Il te faut un score parfait de 5/5 pour débloquer le badge[cite: 7]. Retente ta chance !</p>
        <button onclick="restartIAQuiz()" class="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl shadow transition">
          Recommencer le Quizz 🔄
        </button>
      `;
      if (typeof speakPixo === "function") {
        speakPixo("Presque ! Retente le quizz pour obtenir toutes les bonnes réponses et décrocher ton badge.");
      }
    }

    html += `</div>`;
    container.innerHTML = html;
    return;
  }

  const q = iaQuizQuestions[iaQuizIndex];

  let html = `
    <div class="bg-white border-2 border-amber-200 p-5 rounded-2xl space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold bg-amber-200 text-amber-900 px-3 py-1 rounded-full">
          Question ${iaQuizIndex + 1} / 5[cite: 7]
        </span>
        <span class="text-2xl">${q.icon}</span>
      </div>
      <h4 class="text-lg font-black text-amber-900">${q.question}</h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
  `;

  q.options.forEach((opt, idx) => {
    html += `
      <button onclick="answerIAQuiz(${idx}, ${q.answerIndex})" class="p-3.5 bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 rounded-xl font-bold text-amber-900 text-sm text-left transition shadow-sm">
        ${opt}
      </button>
    `;
  });

  html += `
      </div>
    </div>
  `;

  container.innerHTML = html;
  if (typeof speakPixo === "function") {
    speakPixo(q.question);
  }
}

function answerIAQuiz(selectedIndex, correctIndex) {
  if (selectedIndex === correctIndex) {
    iaQuizScore++;
    if (typeof speakPixo === "function") speakPixo("Bonne réponse !");
  } else {
    if (typeof speakPixo === "function") speakPixo("Ce n'est pas tout à fait ça.");
  }
  iaQuizIndex++;
  renderIAQuiz();
}

function restartIAQuiz() {
  iaQuizIndex = 0;
  iaQuizScore = 0;
  renderIAQuiz();
}