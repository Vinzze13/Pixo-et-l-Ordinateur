// js/moduleCoach.js - Gestion de l'Espace Coach et du suivi pédagogique

function renderCoachLogin() {
    const container = document.getElementById('main-content') || document.body;
    
    container.innerHTML = `
        <div class="max-w-md mx-auto mt-12 bg-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl text-slate-100">
            <h2 class="text-xl font-bold text-indigo-400 mb-4 flex items-center gap-2">
                <span>🔒</span> Accès Espace Coach
            </h2>
            <p class="text-sm text-slate-400 mb-4">Veuillez entrer le mot de passe administrateur pour accéder au suivi de l'apprenant.</p>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Mot de passe</label>
                    <input type="password" id="coach-password" placeholder="Mot de passe..." class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-indigo-500">
                </div>
                <div id="coach-error" class="text-red-400 text-xs hidden">Mot de passe incorrect.</div>
                
                <div class="flex items-center justify-end gap-3 pt-2">
                    <button onclick="location.reload()" class="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200 transition">Retour</button>
                    <button onclick="verifyCoachPassword()" class="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/30">Valider</button>
                </div>
            </div>
        </div>
    `;
}

function verifyCoachPassword() {
    const passwordInput = document.getElementById('coach-password').value;
    const correctPassword = "151214"; 
    
    if (passwordInput === correctPassword) {
        renderCoachDashboard();
    } else {
        document.getElementById('coach-error').classList.remove('hidden');
    }
}

function renderCoachDashboard() {
    const container = document.getElementById('main-content') || document.body;
    const currentNote = localStorage.getItem('coach_note') || "";
    const currentScore = localStorage.getItem('coach_score') || "0";
    
    container.innerHTML = `
        <div class="max-w-2xl mx-auto mt-8 bg-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl text-slate-100 space-y-6">
            <div class="flex items-center justify-between border-b border-slate-800 pb-4">
                <h2 class="text-xl font-bold text-indigo-400 flex items-center gap-2">
                    <span>📊</span> Tableau de Bord - Espace Coach
                </h2>
                <button onclick="location.reload()" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition">Quitter</button>
            </div>

            <!-- Section Score (0 à 100) -->
            <div class="space-y-3 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                <label class="block text-sm font-semibold text-slate-300">Score global de l'apprenant (0 à 100) :</label>
                <div class="flex items-center gap-4">
                    <input type="range" id="coach-score-range" min="0" max="100" value="${currentScore}" oninput="document.getElementById('score-output').innerText = this.value" class="w-full accent-indigo-500 cursor-pointer">
                    <span id="score-output" class="text-lg font-bold text-indigo-400 w-12 text-center bg-slate-900 border border-slate-800 py-1 rounded-lg">${currentScore}</span>
                </div>
            </div>

            <!-- Section Suivi & Notes -->
            <div class="space-y-3">
                <label class="block text-sm font-semibold text-slate-300">Message / Remarques personnalisées pour l'apprenant :</label>
                <textarea id="coach-note-input" rows="4" placeholder="Écrivez vos conseils ou observations ici..." class="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-100 focus:outline-none focus:border-indigo-500 text-sm">${currentNote}</textarea>
                <button onclick="saveCoachData()" class="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-emerald-600/20">Enregistrer les modifications</button>
            </div>

            <!-- Section Zone de Danger -->
            <div class="border-t border-slate-800 pt-6 space-y-3">
                <h3 class="text-sm font-bold text-red-400 uppercase tracking-wider">Zone de danger</h3>
                <p class="text-xs text-slate-400">Permet de remettre à zéro l'intégralité du parcours de l'apprenant (efface les scores, badges et progression).</p>
                <button onclick="resetAppProgress()" class="bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 text-xs font-bold px-4 py-2.5 rounded-xl transition">Réinitialiser tout le parcours</button>
            </div>
        </div>
    `;
}

// Sauvegarde du score et de la note
function saveCoachData() {
    const noteText = document.getElementById('coach-note-input').value;
    const scoreVal = document.getElementById('coach-score-range').value;
    
    localStorage.setItem('coach_note', noteText);
    localStorage.setItem('coach_score', scoreVal);
    
    alert("Données du coach enregistrées avec succès !");
}

function resetAppProgress() {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser tout le parcours de l'apprenant ?")) {
        localStorage.clear();
        alert("Le parcours a été réinitialisé à zéro.");
        location.reload();
    }
}