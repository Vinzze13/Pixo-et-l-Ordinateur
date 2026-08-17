// Fonction pour débloquer un badge (à appeler à la fin de chaque module, ex: unlockBadge(2))
function unlockBadge(moduleId) {
  localStorage.setItem(`pixo_badge_${moduleId}`, 'true');
  // Si on est sur l'accueil, on rafraîchit l'affichage pour illuminer le badge instantanément
  if (typeof renderWelcomePage === 'function' && !document.getElementById('m2-game-area')) {
    renderWelcomePage();
  }
}

// Génère la page d'accueil
function renderWelcomePage() {
  const main = document.getElementById('main-content');
  
  if (currentLearnerName) {
    // Récupération des notes, du suivi du coach et des badges depuis le localStorage
    const coachNote = localStorage.getItem('pixo_coach_note');
    const coachProgress = localStorage.getItem('pixo_coach_progress');

    // Définition des 6 badges à gagner
    const badges = [
      { id: 1, icon: '🖥️', name: 'Matériel' },
      { id: 2, icon: '🖱️', name: 'Clavier' },
      { id: 3, icon: '📁', name: 'Fichiers' },
      { id: 4, icon: '🌐', name: 'Internet' },
      { id: 5, icon: '🛡️', name: 'Sécurité' },
      { id: 6, icon: '🧠', name: 'IA' }
    ];

    // Construction visuelle de la section des badges
    let badgesHTML = `
      <div class="mb-8">
        <h2 class="text-indigo-900 font-black text-xl mb-4 flex items-center justify-center gap-2">
          <span>🏆</span> Ma Collection de Badges
        </h2>
        <div class="flex justify-center gap-3 sm:gap-6 flex-wrap">
    `;

    badges.forEach(b => {
      // On vérifie le format exact utilisé par unlockBadge ainsi que le badge IA spécifique
      const isUnlocked = localStorage.getItem(`pixo_badge_${b.id}`) === 'true' || 
                         localStorage.getItem(`badge_${b.id}`) === 'unlocked' || 
                         (b.id === 6 && localStorage.getItem('pixo_ia_badge_unlocked') === 'true');
      if (isUnlocked) {
        // Badge gagné (Illuminé et doré)
        badgesHTML += `
          <div class="flex flex-col items-center group">
            <div class="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 rounded-full flex items-center justify-center text-2xl sm:text-3xl shadow-[0_0_15px_rgba(251,191,36,0.6)] border-4 border-yellow-100 transform hover:scale-110 transition-all duration-300 cursor-pointer animate-pulse-slow">
              ${b.icon}
            </div>
            <span class="text-[11px] sm:text-xs font-black text-indigo-900 mt-2 bg-white/60 px-2 py-1 rounded-lg">${b.name}</span>
          </div>
        `;
      } else {
        // Badge à gagner (Grisé avec un cadenas)
        badgesHTML += `
          <div class="flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity duration-300">
            <div class="w-14 h-14 sm:w-16 sm:h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl sm:text-3xl shadow-inner border-4 border-gray-300">
              🔒
            </div>
            <span class="text-[10px] sm:text-xs font-bold text-gray-500 mt-2">À gagner</span>
          </div>
        `;
      }
    });
    
    badgesHTML += `</div></div>`;

    // SCÉNARIO A : L'enfant est déjà connecté
    main.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center max-w-5xl mx-auto py-4 relative">
        
        <!-- Boîte principale super colorée et chaleureuse -->
        <div class="bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 p-6 sm:p-10 rounded-[3rem] shadow-2xl border-4 border-indigo-300 w-full mb-6 relative overflow-hidden">
          
          <!-- Bulles de lumière décoratives en arrière-plan -->
          <div class="absolute -top-12 -right-12 w-40 h-40 bg-yellow-300/40 rounded-full blur-2xl"></div>
          <div class="absolute -bottom-12 -left-12 w-40 h-40 bg-pink-300/40 rounded-full blur-2xl"></div>

          <!-- En-tête -->
          <div class="relative z-10">
            <div class="inline-block bg-white/80 backdrop-blur px-6 py-2 rounded-full shadow-sm border-2 border-yellow-300 mb-4 transform -rotate-2">
              <span class="text-3xl">🌟</span> <span class="font-black text-indigo-900 text-lg">Atelier magique de Pixo</span> <span class="text-3xl">🚀</span>
            </div>

            <h1 class="text-4xl sm:text-5xl font-black text-indigo-950 mb-3 tracking-tight">
              Coucou <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 drop-shadow-sm">${currentLearnerName}</span> ! ✨
            </h1>
            
            <!-- Encadré du message du coach style "Post-it" rigolo -->
            ${coachNote ? `
              <div class="max-w-xl mx-auto bg-gradient-to-r from-amber-100 to-yellow-100 border-4 border-amber-300 p-5 rounded-3xl mb-6 shadow-lg text-left transform rotate-1 relative">
                <span class="absolute -top-3 -right-2 text-2xl">💡</span>
                <div class="flex items-center gap-2 font-black text-amber-900 mb-1">
                  <span>⭐</span> Mot de ton coach :
                </div>
                <p class="text-amber-950 text-base font-bold mb-2">${coachNote}</p>
                ${coachProgress ? `<p class="text-indigo-900 text-xs font-bold bg-white/70 px-3 py-1.5 rounded-xl border border-amber-200 inline-block">📈 ${coachProgress}</p>` : ''}
              </div>
            ` : ''}

            <!-- Affichage de la collection de badges -->
            ${badgesHTML}

            <p class="text-indigo-900/80 font-bold text-base sm:text-lg mb-8 max-w-2xl mx-auto border-t-2 border-indigo-100 pt-6">
              Prêt(e) à devenir un(e) vrai(e) champion(ne) de l'ordinateur et de l'IA ? Choisis ta mission du jour pour gagner tes badges ! 👇
            </p>
            
            <!-- Grille des 6 modules ultra-vitaminée -->
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 text-left">
              
              <!-- Module 1 -->
              <button onclick="renderModule1()" class="group bg-gradient-to-br from-emerald-400 to-teal-600 hover:from-emerald-300 hover:to-teal-500 text-white p-5 rounded-3xl flex items-center gap-4 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl border-b-6 border-teal-800 active:translate-y-0.5">
                <span class="text-4xl bg-white/20 p-3.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-inner">🖥️</span>
                <div>
                  <span class="block text-[11px] font-black uppercase tracking-widest text-emerald-100">Module 1</span>
                  <span class="font-black text-lg text-white drop-shadow">Matériel</span>
                </div>
              </button>

              <!-- Module 2 -->
              <button onclick="renderModule2()" class="group bg-gradient-to-br from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-white p-5 rounded-3xl flex items-center gap-4 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl border-b-6 border-orange-700 active:translate-y-0.5">
                <span class="text-4xl bg-white/20 p-3.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-inner">🖱️</span>
                <div>
                  <span class="block text-[11px] font-black uppercase tracking-widest text-amber-100">Module 2</span>
                  <span class="font-black text-lg text-white drop-shadow">Clavier & Souris</span>
                </div>
              </button>

              <!-- Module 3 -->
              <button onclick="renderModule3()" class="group bg-gradient-to-br from-fuchsia-500 to-purple-600 hover:from-fuchsia-400 hover:to-purple-500 text-white p-5 rounded-3xl flex items-center gap-4 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl border-b-6 border-purple-800 active:translate-y-0.5">
                <span class="text-4xl bg-white/20 p-3.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-inner">📁</span>
                <div>
                  <span class="block text-[11px] font-black uppercase tracking-widest text-fuchsia-100">Module 3</span>
                  <span class="font-black text-lg text-white drop-shadow">Logiciels & Fichiers</span>
                </div>
              </button>

              <!-- Module 4 -->
              <button onclick="renderModule4()" class="group bg-gradient-to-br from-sky-400 to-blue-600 hover:from-sky-300 hover:to-blue-500 text-white p-5 rounded-3xl flex items-center gap-4 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl border-b-6 border-blue-800 active:translate-y-0.5">
                <span class="text-4xl bg-white/20 p-3.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-inner">🌐</span>
                <div>
                  <span class="block text-[11px] font-black uppercase tracking-widest text-sky-100">Module 4</span>
                  <span class="font-black text-lg text-white drop-shadow">Internet & Sécurité</span>
                </div>
              </button>

              <!-- Module 5 -->
              <button onclick="renderModule5()" class="group bg-gradient-to-br from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white p-5 rounded-3xl flex items-center gap-4 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl border-b-6 border-red-800 active:translate-y-0.5">
                <span class="text-4xl bg-white/20 p-3.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-inner">🛡️</span>
                <div>
                  <span class="block text-[11px] font-black uppercase tracking-widest text-rose-100">Module 5</span>
                  <span class="font-black text-lg text-white drop-shadow">Web Sûr</span>
                </div>
              </button>

              <!-- Module 6 (IA) -->
              <button onclick="renderModuleIA()" class="group bg-gradient-to-br from-indigo-500 to-violet-700 hover:from-indigo-400 hover:to-violet-600 text-white p-5 rounded-3xl flex items-center gap-4 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl border-b-6 border-indigo-900 active:translate-y-0.5">
                <span class="text-4xl bg-white/20 p-3.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-inner">🧠</span>
                <div>
                  <span class="block text-[11px] font-black uppercase tracking-widest text-indigo-200">Module 6</span>
                  <span class="font-black text-lg text-white drop-shadow">L'IA & Toi</span>
                </div>
              </button>

            </div>
          </div>
        </div>

        <button onclick="resetLearnerName()" class="text-sm font-black text-indigo-600 bg-white/90 hover:bg-rose-100 hover:text-rose-600 px-5 py-2.5 rounded-2xl shadow-md transition border-2 border-indigo-200 flex items-center gap-2">
          <span>✏️</span> Changer de prénom (et réinitialiser)
        </button>
      </div>
    `;
    if (typeof speakPixo === "function") {
      speakPixo(`Bonjour ${currentLearnerName} ! Regarde tes badges et choisis une activité pour commencer !`);
    }
  } else {
    // SCÉNARIO B : Premier passage, on demande le prénom
    main.innerHTML = `
      <div class="flex flex-col items-center justify-center text-center max-w-md mx-auto py-6">
        <div class="bg-gradient-to-b from-white to-amber-50 p-8 sm:p-10 rounded-[3rem] shadow-2xl border-4 border-yellow-400 w-full relative overflow-hidden">
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-yellow-200/50 rounded-full blur-xl"></div>
          
          <span class="text-7xl block mb-4 animate-bounce">🤖✨</span>
          <h1 class="text-3xl font-black text-indigo-950 mb-2">Bienvenue dans l'Atelier !</h1>
          <p class="text-gray-600 font-bold text-sm mb-6">Je m'appelle Pixo ! Comment tu t'appelles ?</p>
          
          <form onsubmit="saveLearnerName(event)" class="flex flex-col gap-4">
            <input 
              type="text" 
              id="learner-name-input" 
              placeholder="Écris ton prénom ici..." 
              required
              class="w-full px-5 py-4 rounded-2xl border-4 border-indigo-200 font-black text-center text-2xl text-indigo-900 focus:border-yellow-400 focus:outline-none shadow-inner bg-white"
            />
            <button type="submit" class="w-full py-4 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-yellow-950 font-black text-xl rounded-2xl shadow-xl transition transform hover:scale-105 border-b-4 border-amber-600">
              C'est parti ! 🚀
            </button>
          </form>
        </div>
      </div>
    `;
    if (typeof speakPixo === "function") {
      speakPixo("Bienvenue ! Comment tu t'appelles ? Écris ton prénom pour commencer !");
    }
    
    setTimeout(() => {
      const input = document.getElementById('learner-name-input');
      if (input) input.focus();
    }, 100);
  }
}

// Enregistre le prénom
function saveLearnerName(event) {
  event.preventDefault();
  const input = document.getElementById('learner-name-input');
  if (input && input.value.trim() !== '') {
    currentLearnerName = input.value.trim();
    localStorage.setItem('pixo_learner_name', currentLearnerName);
    renderWelcomePage();
  }
}

// Efface le prénom sauvegardé ET réinitialise les badges
function resetLearnerName() {
  currentLearnerName = '';
  localStorage.removeItem('pixo_learner_name');
  
  // On efface aussi tous les badges pour le prochain joueur (y compris le badge IA)
  for(let i = 1; i <= 6; i++) {
    localStorage.removeItem(`pixo_badge_${i}`);
    localStorage.removeItem(`badge_${i}`);
  }
  localStorage.removeItem('pixo_ia_badge_unlocked');
  
  renderWelcomePage();
}

// Démarrage automatique au chargement
window.onload = () => {
  renderWelcomePage();
};