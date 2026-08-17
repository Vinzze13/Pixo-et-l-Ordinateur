// Variable globale qui retient le prénom (sauvegardé dans le navigateur)
let currentLearnerName = localStorage.getItem('pixo_learner_name') || '';

// Fonction pour faire parler le robot Pixo
function speakPixo(text) {
  const pixoTextEl = document.getElementById('pixo-text');
  if (pixoTextEl) {
    pixoTextEl.innerText = text;
  }

  // Voix synthèse vocale
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stoppe la parole précédente
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.pitch = 1.2; // Voix légèrement plus aiguë/enfantine
    utterance.rate = 0.95; // Rythme adapté aux enfants
    window.speechSynthesis.speak(utterance);
  }
}