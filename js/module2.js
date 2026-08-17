// js/module2.js

function renderModule2() {
    const container = document.getElementById('main-content');
    if (!container) return;

    container.innerHTML = `
        <div class="max-w-4xl mx-auto p-6 bg-white rounded-3xl shadow-xl border-4 border-amber-300 w-full">
            <div class="flex items-center justify-between mb-6">
                <button onclick="renderWelcomePage()" class="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl text-sm transition">
                    ⬅️ Retour au menu
                </button>
                <h2 class="text-2xl font-black text-amber-800">Module 2 : Salle d'arcade Clavier & Souris 🎮⌨️🖱️</h2>
            </div>

            <p class="text-gray-600 text-center mb-6 font-semibold">
                Viens tester tes réflexes, ta vitesse et ton adresse avec nos mini-jeux et ton défi quiz ! Objectif : 10 réussites !
            </p>

            <!-- Menu des mini-jeux et du quiz -->
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-6">
                <button onclick="lancerJeuCible()" class="bg-purple-100 hover:bg-purple-200 border-2 border-purple-300 p-3 rounded-2xl flex flex-col items-center transition transform hover:scale-105">
                    <span class="text-2xl mb-1">🎯</span>
                    <span class="font-bold text-xs text-purple-900 text-center">Cible Rebelle</span>
                </button>

                <button onclick="lancerJeuClicsRapides()" class="bg-indigo-100 hover:bg-indigo-200 border-2 border-indigo-300 p-3 rounded-2xl flex flex-col items-center transition transform hover:scale-105">
                    <span class="text-2xl mb-1">⚡</span>
                    <span class="font-bold text-xs text-indigo-900 text-center">Clics Éclairs</span>
                </button>

                <button onclick="lancerJeuClicDroit()" class="bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 p-3 rounded-2xl flex flex-col items-center transition transform hover:scale-105">
                    <span class="text-2xl mb-1">🖱️</span>
                    <span class="font-bold text-xs text-amber-900 text-center">Le Clic Droit</span>
                </button>

                <button onclick="lancerJeuBulles()" class="bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 p-3 rounded-2xl flex flex-col items-center transition transform hover:scale-105">
                    <span class="text-2xl mb-1">🫧</span>
                    <span class="font-bold text-xs text-sky-900 text-center">Chasse Bulles</span>
                </button>

                <button onclick="lancerJeuClavier()" class="bg-pink-100 hover:bg-pink-200 border-2 border-pink-300 p-3 rounded-2xl flex flex-col items-center transition transform hover:scale-105">
                    <span class="text-2xl mb-1">⌨️</span>
                    <span class="font-bold text-xs text-pink-900 text-center">Sprint Clavier</span>
                </button>

                <button onclick="lancerQuizModule2()" class="bg-yellow-100 hover:bg-yellow-200 border-2 border-yellow-300 p-3 rounded-2xl flex flex-col items-center transition transform hover:scale-105">
                    <span class="text-2xl mb-1">🏆</span>
                    <span class="font-bold text-xs text-yellow-900 text-center">Quiz Arcade</span>
                </button>
            </div>

            <!-- Zone dynamique des mini-jeux et du quiz -->
            <div id="m2-game-area" class="mt-4">
                <div class="p-8 bg-amber-50 rounded-2xl border-2 border-dashed border-amber-300 text-center text-gray-500 font-bold">
                    👆 Choisis un mini-jeu ou le quiz ci-dessus pour commencer !
                </div>
            </div>
        </div>
    `;

    if (typeof speakPixo === 'function') {
        speakPixo("Bienvenue dans la salle d'arcade ! Atteins le score de 10 pour gagner dans les mini-jeux !");
    }
}

// ==========================================
// 1. MINI-JEU : LA CIBLE REBELLE (OBJECTIF : 10)
// ==========================================
let scoreCible = 0;
function lancerJeuCible() {
    scoreCible = 0;
    const gameArea = document.getElementById('m2-game-area');
    gameArea.innerHTML = `
        <div class="p-6 bg-purple-50 rounded-2xl border-2 border-purple-300 text-center relative h-72 overflow-hidden shadow-inner" id="box-cible">
            <h4 class="font-bold text-purple-900 mb-1">🎯 Attrape la cible 10 fois avec ton clic gauche !</h4>
            <p id="score-cible" class="text-lg font-black text-purple-700 mb-2">Score : 0 / 10</p>
            <button id="btn-cible" onclick="clicCibleRebelle()" class="absolute px-5 py-3 bg-yellow-400 hover:bg-yellow-500 text-yellow-950 font-black rounded-2xl shadow-lg transition transform active:scale-90">
                Touche-moi ! 🌟
            </button>
        </div>
    `;
    deplacerCibleRebelle();
    if (typeof speakPixo === 'function') speakPixo("Attrape la cible rebelle 10 fois !");
}

function deplacerCibleRebelle() {
    const btn = document.getElementById('btn-cible');
    const box = document.getElementById('box-cible');
    if (!btn || !box) return;
    
    const maxX = box.clientWidth - 140;
    const maxY = box.clientHeight - 90;
    const randomX = Math.floor(Math.random() * Math.max(10, maxX));
    const randomY = Math.floor(Math.random() * Math.max(50, maxY));
    
    btn.style.left = randomX + 'px';
    btn.style.top = Math.max(70, randomY) + 'px';
}

function clicCibleRebelle() {
    scoreCible++;
    const scoreEl = document.getElementById('score-cible');
    
    if (scoreCible >= 10) {
        const box = document.getElementById('box-cible');
        box.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full">
                <span class="text-5xl mb-2">🎉</span>
                <h4 class="text-2xl font-black text-purple-900 mb-2">Victoire ! 10 cibles attrapées !</h4>
                <button onclick="lancerJeuCible()" class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-xl shadow transition">
                    Rejouer 🔄
                </button>
            </div>
        `;
        if (typeof speakPixo === 'function') speakPixo("Bravo ! Tu as attrapé les 10 cibles !");
        return;
    }

    if (scoreEl) scoreEl.innerText = `Score : ${scoreCible} / 10`;
    deplacerCibleRebelle();
}

// ==========================================
// 2. MINI-JEU : CLICS ÉCLAIRS (OBJECTIF : 10 CLICS)
// ==========================================
let scoreClics = 0;
let tempsRestant = 10;
let intervalClics = null;
let jeuActif = false;

function lancerJeuClicsRapides() {
    scoreClics = 0;
    tempsRestant = 10;
    jeuActif = true;
    clearInterval(intervalClics);

    const gameArea = document.getElementById('m2-game-area');
    gameArea.innerHTML = `
        <div class="p-6 bg-indigo-50 rounded-2xl border-2 border-indigo-300 text-center">
            <h4 class="font-bold text-indigo-900 mb-1">⚡ Fais 10 clics le plus vite possible !</h4>
            <p class="text-sm font-bold text-indigo-600 mb-3">Temps : <span id="timer-clics" class="text-red-600 text-lg">10</span>s</p>
            <button id="btn-frenesie" onclick="clicFrenesie()" class="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl rounded-2xl shadow-xl transition transform active:scale-95">
                CLIQUE ! 🚀 (<span id="score-frenesie">0</span> / 10)
            </button>
        </div>
    `;

    if (typeof speakPixo === 'function') speakPixo("Prêt ? Fais 10 clics le plus vite possible !");

    intervalClics = setInterval(() => {
        tempsRestant--;
        const timerEl = document.getElementById('timer-clics');
        if (timerEl) timerEl.innerText = tempsRestant;

        if (tempsRestant <= 0 && jeuActif) {
            clearInterval(intervalClics);
            jeuActif = false;
            const btn = document.getElementById('btn-frenesie');
            if (btn) {
                btn.disabled = true;
                btn.className = "px-8 py-4 bg-gray-400 text-white font-black text-xl rounded-2xl cursor-not-allowed";
                btn.innerHTML = `⏰ Oups, temps écoulé ! (${scoreClics}/10)`;
            }
            if (typeof speakPixo === 'function') speakPixo("Temps écoulé ! Retente ta chance !");
        }
    }, 1000);
}

function clicFrenesie() {
    if (!jeuActif) return;
    scoreClics++;
    const scoreEl = document.getElementById('score-frenesie');
    if (scoreEl) scoreEl.innerText = scoreClics;

    if (scoreClics >= 10) {
        clearInterval(intervalClics);
        jeuActif = false;
        const btn = document.getElementById('btn-frenesie');
        if (btn) {
            btn.className = "px-8 py-4 bg-green-600 text-white font-black text-xl rounded-2xl shadow-xl";
            btn.innerHTML = `🎉 Gagné en ${10 - tempsRestant} secondes ! 🏆`;
        }
        if (typeof speakPixo === 'function') speakPixo(`Bravo ! Tu as fait tes 10 clics en ${10 - tempsRestant} secondes !`);
    }
}

// ==========================================
// 3. MINI-JEU : LE DÉFI DU CLIC DROIT 🖱️
// ==========================================
function lancerJeuClicDroit() {
    const gameArea = document.getElementById('m2-game-area');
    gameArea.innerHTML = `
        <div class="p-6 bg-amber-50 rounded-2xl border-2 border-amber-300 text-center">
            <h4 class="font-bold text-amber-900 mb-2">🖱️ À quoi sert le Clic Droit ?</h4>
            <p class="text-sm text-gray-700 mb-4">
                Le clic droit sert à ouvrir un <strong>menu secret</strong> (un menu contextuel) pour faire des actions spéciales : 
                copier, coller, renommer un fichier ou changer les propriétés !
            </p>
            <div class="p-4 bg-white rounded-xl border-2 border-amber-200 shadow-inner mb-4">
                <p class="font-bold text-amber-800 mb-2">👉 Fais un CLIC DROIT sur la boîte ci-dessous pour l'ouvrir :</p>
                <div id="boite-clic-droit" oncontextmenu="reussiteClicDroit(event)" 
                     class="h-32 bg-amber-100 rounded-xl border-2 border-dashed border-amber-400 flex items-center justify-center cursor-pointer select-none">
                    <span id="texte-clic-droit" class="font-black text-amber-900">Zone de test du Clic Droit 🎯</span>
                </div>
            </div>
            <p id="feedback-clic-droit" class="text-sm font-bold text-emerald-600 h-6"></p>
        </div>
    `;
    if (typeof speakPixo === 'function') {
        speakPixo("Découvre le clic droit ! Fais un clic droit dans la zone rectangulaire.");
    }
}

function reussiteClicDroit(event) {
    event.preventDefault(); 
    const feedback = document.getElementById('feedback-clic-droit');
    const boite = document.getElementById('boite-clic-droit');
    
    if (feedback && boite) {
        feedback.innerText = "🎉 Bravo ! Tu as réussi ton clic droit et ouvert le menu secret !";
        boite.className = "h-32 bg-emerald-100 rounded-xl border-2 border-emerald-500 flex items-center justify-center cursor-pointer select-none";
        boite.innerHTML = "<span class='font-black text-emerald-800 text-lg'>✨ Menu secret ouvert avec succès ! ✨</span>";
        if (typeof speakPixo === 'function') {
            speakPixo("Bravo ! Le clic droit a ouvert le menu secret.");
        }
    }
}

// ==========================================
// 4. MINI-JEU : LA CHASSE AUX BULLES (OBJECTIF : 10 BULLES)
// ==========================================
let scoreBulles = 0;
function lancerJeuBulles() {
    scoreBulles = 0;
    const gameArea = document.getElementById('m2-game-area');
    gameArea.innerHTML = `
        <div class="p-6 bg-sky-50 rounded-2xl border-2 border-sky-300 text-center relative h-72 overflow-hidden shadow-inner" id="box-bulles">
            <h4 class="font-bold text-sky-900 mb-1">🫧 Éclate 10 bulles !</h4>
            <p id="score-bulles" class="text-lg font-black text-sky-700 mb-2">Bulles éclatées : 0 / 10</p>
            <div id="bulle-container"></div>
        </div>
    `;
    genererBulleAleatoire();
    if (typeof speakPixo === 'function') speakPixo("Éclate 10 bulles pour gagner !");
}

function genererBulleAleatoire() {
    const box = document.getElementById('box-bulles');
    const container = document.getElementById('bulle-container');
    if (!box || !container) return;

    container.innerHTML = '';

    if (scoreBulles >= 10) {
        box.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full">
                <span class="text-5xl mb-2">🎉</span>
                <h4 class="text-2xl font-black text-sky-900 mb-2">Incroyable ! 10 bulles éclatées !</h4>
                <button onclick="lancerJeuBulles()" class="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-black rounded-xl shadow transition">
                    Rejouer 🔄
                </button>
            </div>
        `;
        if (typeof speakPixo === 'function') speakPixo("Bravo ! Tu as éclaté les 10 bulles !");
        return;
    }

    const emojisBulles = ["🔵", "🟣", "🟢", "🟡", "🟠", "⭐"];
    const bulle = document.createElement('button');
    bulle.innerText = emojisBulles[Math.floor(Math.random() * emojisBulles.length)];
    bulle.className = "absolute text-3xl transition transform hover:scale-125 cursor-pointer p-2";
    
    const maxX = box.clientWidth - 60;
    const maxY = box.clientHeight - 80;
    const randomX = Math.floor(Math.random() * Math.max(10, maxX));
    const randomY = Math.floor(Math.random() * Math.max(50, maxY));
    
    bulle.style.left = randomX + 'px';
    bulle.style.top = Math.max(60, randomY) + 'px';

    bulle.onclick = () => {
        scoreBulles++;
        const scoreEl = document.getElementById('score-bulles');
        if (scoreEl) scoreEl.innerText = `Bulles éclatées : ${scoreBulles} / 10`;
        genererBulleAleatoire();
    };

    container.appendChild(bulle);
}

// ==========================================
// 5. MINI-JEU : SPRINT CLAVIER (OBJECTIF : 10 MOTS)
// ==========================================
const listeMotsClavier = ["PIXO", "SOURIS", "CLAVIER", "ÉCRAN", "ORDINATEUR", "ROBOT", "INTERNET", "JEUX", "VITESSE"];
let motActuelIndex = "";
let scoreMotsDactylo = 0;

function lancerJeuClavier() {
    scoreMotsDactylo = 0;
    choisirNouveauMotClavier();
    const gameArea = document.getElementById('m2-game-area');
    gameArea.innerHTML = `
        <div class="p-6 bg-pink-50 rounded-2xl border-2 border-pink-300 text-center" id="box-dactylo">
            <h4 class="font-bold text-pink-900 mb-1">⌨️ Sprint Clavier : Tape 10 mots corrects !</h4>
            <p id="score-dactylo" class="text-xs font-bold text-pink-700 mb-2">Mots réussis : 0 / 10</p>
            <div id="mot-a-taper" class="text-4xl font-black text-pink-700 my-3 tracking-widest">${motActuelIndex}</div>
            <input type="text" id="input-dactylo" placeholder="Écris le mot ici..." autocomplete="off"
                class="px-4 py-3 rounded-xl border-2 border-pink-400 font-bold text-center text-xl focus:outline-none shadow-inner"
                oninput="verifierMotClavier(event)"
            />
            <p id="feedback-dactylo" class="text-sm font-bold mt-3 text-emerald-600 h-6"></p>
        </div>
    `;
    
    setTimeout(() => {
        const inp = document.getElementById('input-dactylo');
        if (inp) inp.focus();
    }, 100);

    if (typeof speakPixo === 'function') speakPixo(`Tape 10 mots. Premier mot : ${motActuelIndex}`);
}

function choisirNouveauMotClavier() {
    motActuelIndex = listeMotsClavier[Math.floor(Math.random() * listeMotsClavier.length)];
}

function verifierMotClavier(event) {
    const input = document.getElementById('input-dactylo');
    const feedback = document.getElementById('feedback-dactylo');
    const scoreEl = document.getElementById('score-dactylo');
    const boxDactylo = document.getElementById('box-dactylo');
    if (!input || !feedback) return;

    if (input.value.trim().toUpperCase() === motActuelIndex) {
        scoreMotsDactylo++;
        
        if (scoreMotsDactylo >= 10) {
            boxDactylo.innerHTML = `
                <div class="py-4">
                    <span class="text-5xl block mb-2">🎉</span>
                    <h4 class="text-2xl font-black text-pink-900 mb-2">Champion du clavier ! 10 mots validés !</h4>
                    <button onclick="lancerJeuClavier()" class="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-black rounded-xl shadow transition">
                        Rejouer 🔄
                    </button>
                </div>
            `;
            if (typeof speakPixo === 'function') speakPixo("Fantastique ! Tu as validé tes 10 mots au clavier !");
            return;
        }

        if (scoreEl) scoreEl.innerText = `Mots réussis : ${scoreMotsDactylo} / 10`;
        feedback.innerText = "🎉 Bien joué !";
        if (typeof speakPixo === 'function') speakPixo("Bien joué !");
        
        setTimeout(() => {
            choisirNouveauMotClavier();
            const motEl = document.getElementById('mot-a-taper');
            if (motEl) motEl.innerText = motActuelIndex;
            input.value = "";
            feedback.innerText = "";
            if (typeof speakPixo === 'function') speakPixo(motActuelIndex);
        }, 700);
    }
}

// ==========================================
// 6. QUIZ DU MODULE 2 (5 QUESTIONS) + BADGE 2
// ==========================================
const quizModule2Questions = [
    {
        question: "À quoi sert principalement le clic gauche de la souris ?",
        icon: "🖱️",
        answer: "Sélectionner ou ouvrir des éléments",
        options: ["Ouvrir un menu secret", "Sélectionner ou ouvrir des éléments", "Éteindre l'ordinateur", "Imprimer un dessin"]
    },
    {
        question: "Que permet d'afficher le clic droit de la souris ?",
        icon: "📂",
        answer: "Un menu contextuel (menu secret)",
        options: ["Une image animée", "Un jeu vidéo", "Un menu contextuel (menu secret)", "La météo"]
    },
    {
        question: "Quelle partie du clavier utilise-t-on pour écrire des lettres ?",
        icon: "⌨️",
        answer: "Les touches de l'alphabet",
        options: ["Les touches de l'alphabet", "La prise électrique", "Les haut-parleurs", "Le tapis de souris"]
    },
    {
        question: "Quelle touche du clavier permet de faire un espace entre les mots ?",
        icon: "🔤",
        answer: "La barre d'espace",
        options: ["La touche Entrée", "La barre d'espace", "Le bouton Échap", "La touche Supprimer"]
    },
    {
        question: "Quelle touche permet de passer à la ligne suivante ou de valider ?",
        icon: "↵",
        answer: "La touche Entrée (Enter)",
        options: ["La touche Entrée (Enter)", "Le verrouillage majuscule", "La souris", "Le câble USB"]
    }
];

let currentQuizM2Index = 0;
let quizM2Score = 0;

function lancerQuizModule2() {
    currentQuizM2Index = 0;
    quizM2Score = 0;
    afficherQuestionQuizM2();
    if (typeof speakPixo === 'function') {
        speakPixo("C'est parti pour le quiz de l'arcade ! Réponds bien aux questions.");
    }
}

function afficherQuestionQuizM2() {
    const gameArea = document.getElementById('m2-game-area');
    if (!gameArea) return;

    if (currentQuizM2Index >= quizModule2Questions.length) {
        // Enregistrement large pour forcer le déblocage peu importe le script principal
        localStorage.setItem('badge_2', 'unlocked');
        localStorage.setItem('badge2', 'true');
        localStorage.setItem('module2_completed', 'true');
        
        if (typeof window.verifierBadges === 'function') {
            window.verifierBadges();
        }
        if (typeof window.chargerProgression === 'function') {
            window.chargerProgression();
        }

        gameArea.innerHTML = `
            <div class="p-8 bg-yellow-50 rounded-2xl border-4 border-yellow-300 text-center">
                <span class="text-6xl block mb-3">🏆</span>
                <h4 class="text-2xl font-black text-yellow-800 mb-2">Quiz Terminé !</h4>
                <p class="text-lg font-bold text-gray-700 mb-2">Ton score : ${quizM2Score} / ${quizModule2Questions.length}</p>
                <div class="my-4 p-3 bg-amber-100 rounded-xl border-2 border-amber-300 inline-block">
                    <span class="text-2xl">🏅</span>
                    <span class="font-black text-amber-900 text-sm">Badge 2 Déverrouillé !</span>
                </div>
                <p class="text-sm font-semibold text-gray-600 mb-6">Tu es devenu un pro du clavier et de la souris !</p>
                <button onclick="lancerQuizModule2()" class="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-black rounded-xl shadow transition">
                    Recommencer le Quiz 🔄
                </button>
            </div>
        `;
        if (typeof speakPixo === 'function') {
            speakPixo(`Quiz terminé ! Tu as obtenu ${quizM2Score} sur ${quizModule2Questions.length}. Bravo, tu as gagné le badge numéro 2 !`);
        }
        return;
    }

    const q = quizModule2Questions[currentQuizM2Index];
    let html = `
        <div class="p-6 bg-yellow-50 rounded-2xl border-2 border-yellow-300 text-center">
            <div class="flex justify-between items-center mb-3">
                <span class="text-xs font-bold bg-yellow-200 text-yellow-900 px-3 py-1 rounded-full">Question ${currentQuizM2Index + 1} sur ${quizModule2Questions.length}</span>
                <span class="text-3xl">${q.icon}</span>
            </div>
            <h4 class="text-lg font-black text-amber-900 mb-4">${q.question}</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
    `;

    q.options.forEach(option => {
        const escapedOption = option.replace(/'/g, "\\'");
        const escapedAnswer = q.answer.replace(/'/g, "\\'");
        html += `
            <button onclick="verifierReponseQuizM2('${escapedOption}', '${escapedAnswer}')" class="bg-white hover:bg-yellow-100 border-2 border-yellow-300 p-3 rounded-xl font-bold text-amber-900 text-sm shadow-sm transition transform hover:scale-105">
                ${option}
            </button>
        `;
    });

    html += `
            </div>
        </div>
    `;

    gameArea.innerHTML = html;
    if (typeof speakPixo === 'function') {
        speakPixo(q.question);
    }
}

function verifierReponseQuizM2(selected, correct) {
    const gameArea = document.getElementById('m2-game-area');
    if (!gameArea) return;

    if (selected === correct) {
        quizM2Score++;
        if (typeof speakPixo === 'function') speakPixo("Bravo, c'est exact !");
        gameArea.innerHTML = `
            <div class="p-6 bg-green-100 rounded-2xl border-4 border-green-400 text-center">
                <span class="text-5xl block mb-2">🎉</span>
                <h4 class="text-xl font-black text-green-800 mb-1">Bonne réponse !</h4>
                <p class="text-green-700 font-bold mb-4">Tu assures un max !</p>
                <button onclick="passerQuestionSuivanteQuizM2()" class="px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl shadow transition">
                    Question suivante ➡️
                </button>
            </div>
        `;
    } else {
        if (typeof speakPixo === 'function') speakPixo("Dommage, ce n'était pas la bonne réponse.");
        gameArea.innerHTML = `
            <div class="p-6 bg-rose-100 rounded-2xl border-4 border-rose-300 text-center">
                <span class="text-5xl block mb-2">😅</span>
                <h4 class="text-xl font-black text-rose-800 mb-1">Oups ! La bonne réponse était :</h4>
                <p class="text-rose-900 font-bold mb-4 underline">${correct}</p>
                <button onclick="passerQuestionSuivanteQuizM2()" class="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-xl shadow transition">
                    Question suivante ➡️
                </button>
            </div>
        `;
    }
}

function passerQuestionSuivanteQuizM2() {
    currentQuizM2Index++;
    afficherQuestionQuizM2();
}