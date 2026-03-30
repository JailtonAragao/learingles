const words = [
    { emoji: '🏃', en: 'Run', pt: 'Correr' },
    { emoji: '🚶', en: 'Walk', pt: 'Andar' },
    { emoji: '🗣️', en: 'Speak', pt: 'Falar' },
    { emoji: '🎧', en: 'Listen', pt: 'Ouvir' },
    { emoji: '🧠', en: 'Think', pt: 'Pensar' },
    { emoji: '🛒', en: 'Buy', pt: 'Comprar' },
    { emoji: '💸', en: 'Pay', pt: 'Pagar' },
    { emoji: '🦘', en: 'Jump', pt: 'Pular' },
    { emoji: '😂', en: 'Laugh', pt: 'Rir' },
    { emoji: '😭', en: 'Cry', pt: 'Chorar' },
    { emoji: '💪', en: 'Strong', pt: 'Forte' },
    { emoji: '🦒', en: 'Tall', pt: 'Alto' },
    { emoji: '📏', en: 'Short', pt: 'Baixo' },
    { emoji: '🌹', en: 'Beautiful', pt: 'Bonita' },
    { emoji: '👹', en: 'Ugly', pt: 'Feio' },
    { emoji: '💰', en: 'Rich', pt: 'Rico' },
    { emoji: '🧠', en: 'Smart', pt: 'Inteligente' },
    { emoji: '🦸', en: 'Brave', pt: 'Corajoso' },
    { emoji: '✨', en: 'Clean', pt: 'Limpo' },
    { emoji: '🦁', en: 'Lion', pt: 'Leão' },
    { emoji: '🦅', en: 'Eagle', pt: 'Águia' },
    { emoji: '🐻', en: 'Bear', pt: 'Urso' },
    { emoji: '🌊', en: 'Sea', pt: 'Mar' },
    { emoji: '🌧️', en: 'Rain', pt: 'Chuva' },
    { emoji: '🔥', en: 'Fire', pt: 'Fogo' },
    { emoji: '🌲', en: 'Forest', pt: 'Floresta' },
    { emoji: '⛰️', en: 'Mountain', pt: 'Montanha' },
    { emoji: '📱', en: 'Phone', pt: 'Celular' },
    { emoji: '☕', en: 'Coffee', pt: 'Café' },
    { emoji: '🚗', en: 'Car', pt: 'Carro' },
    { emoji: '🔑', en: 'Key', pt: 'Chave' },
    { emoji: '⌚', en: 'Watch', pt: 'Relógio' },
    { emoji: '🏠', en: 'House', pt: 'Casa' },
    { emoji: '👋', en: 'Hello, how are you?', pt: 'Olá, como você está?' },
    { emoji: '🤝', en: 'Nice to meet you.', pt: 'Prazer em conhecer você.' },
    { emoji: '📛', en: 'What is your name?', pt: 'Qual é o seu nome?' },
    { emoji: '👤', en: 'My name is...', pt: 'Meu nome é...' },
    { emoji: '🌅', en: 'Good morning!', pt: 'Bom dia!' },
    { emoji: '🌙', en: 'Good night.', pt: 'Boa noite.' },
    { emoji: '✌️', en: 'See you later.', pt: 'Te vejo mais tarde.' },
    { emoji: '✅', en: 'Yes, please.', pt: 'Sim, por favor.' },
    { emoji: '❌', en: 'No, thank you.', pt: 'Não, obrigado(a).' },
    { emoji: '🚶', en: 'Excuse me.', pt: 'Com licença.' },
    { emoji: '🤷', en: "I don't understand.", pt: 'Eu não entendo.' },
    { emoji: '🤐', en: "I don't speak English.", pt: 'Eu não falo inglês.' },
    { emoji: '🆘', en: 'Can you help me?', pt: 'Você pode me ajudar?' },
    { emoji: '🔁', en: 'Can you repeat, please?', pt: 'Você pode repetir, por favor?' },
    { emoji: '🐢', en: 'Speak slowly, please.', pt: 'Fale devagar, por favor.' },
    { emoji: '🚨', en: 'I need help.', pt: 'Eu preciso de ajuda.' },
    { emoji: '🚽', en: 'Where is the bathroom?', pt: 'Onde é o banheiro?' },
    { emoji: '💰', en: 'How much is this?', pt: 'Quanto custa isso?' },
    { emoji: '🗺️', en: 'I am lost.', pt: 'Estou perdido(a).' },
    { emoji: '🚓', en: 'Call the police!', pt: 'Ligue para a polícia!' },
    { emoji: '🤤', en: 'I am hungry.', pt: 'Estou com fome.' },
    { emoji: '💧', en: 'I am thirsty.', pt: 'Estou com sede.' },
    { emoji: '☕', en: 'I want coffee, please.', pt: 'Eu quero café, por favor.' },
    { emoji: '🥛', en: 'Can I have water?', pt: 'Posso beber água?' },
    { emoji: '📖', en: 'The menu, please.', pt: 'O cardápio, por favor.' },
    { emoji: '🧾', en: 'The bill, please.', pt: 'A conta, por favor.' },
    { emoji: '😋', en: 'This is delicious.', pt: 'Isso está delicioso.' },
    { emoji: '🥗', en: "I don't eat meat.", pt: 'Eu não como carne.' },
    { emoji: '🍺', en: 'One beer, please.', pt: 'Uma cerveja, por favor.' },
    { emoji: '❤️', en: 'I like this food.', pt: 'Eu gosto dessa comida.' },
    { emoji: '🏨', en: 'Where is the hotel?', pt: 'Onde é o hotel?' },
    { emoji: '📅', en: 'I have a reservation.', pt: 'Eu tenho uma reserva.' },
    { emoji: '🚕', en: 'I need a taxi.', pt: 'Eu preciso de um táxi.' },
    { emoji: '✈️', en: 'Take me to the airport.', pt: 'Me leve ao aeroporto.' },
    { emoji: '🚆', en: 'Does this train go to...?', pt: 'Este trem vai para...?' },
    { emoji: '⬅️', en: 'Turn left.', pt: 'Vire à esquerda.' },
    { emoji: '➡️', en: 'Turn right.', pt: 'Vire à direita.' },
    { emoji: '⬆️', en: 'Go straight.', pt: 'Siga em frente.' },
    { emoji: '⌚', en: 'What time is it?', pt: 'Que horas são?' },
    { emoji: '🎫', en: 'I want to buy a ticket.', pt: 'Quero comprar uma passagem.' },
    { emoji: '😄', en: 'I am happy.', pt: 'Estou feliz.' },
    { emoji: '🥱', en: 'I am tired.', pt: 'Estou cansado(a).' },
    { emoji: '❤️', en: 'I love you.', pt: 'Eu amo você.' },
    { emoji: '👍', en: 'I like it.', pt: 'Eu gosto disso.' },
    { emoji: '👎', en: "I don't like it.", pt: 'Eu não gosto disso.' },
    { emoji: '🤢', en: 'I feel sick.', pt: 'Eu me sinto doente.' },
    { emoji: '🎒', en: 'I am ready.', pt: 'Estou pronto(a).' },
    { emoji: '🚀', en: "Let's go!", pt: 'Vamos lá!' },
    { emoji: '✨', en: 'It is beautiful.', pt: 'É lindo(a).' },
    { emoji: '☀️', en: 'Have a good day!', pt: 'Tenha um bom dia!' },
    { emoji: '🐶', en: 'Dog', pt: 'Cachorro' },
    { emoji: '🐱', en: 'Cat', pt: 'Gato' },
    { emoji: '🐦', en: 'Bird', pt: 'Pássaro' },
    { emoji: '🐟', en: 'Fish', pt: 'Peixe' },
    { emoji: '🐴', en: 'Horse', pt: 'Cavalo' },
    { emoji: '🐄', en: 'Cow', pt: 'Vaca' },
    { emoji: '🐷', en: 'Pig', pt: 'Porco' },
    { emoji: '🐔', en: 'Chicken', pt: 'Galinha' },
    { emoji: '🐒', en: 'Monkey', pt: 'Macaco' },
    { emoji: '🐻', en: 'Bear', pt: 'Urso' },
    { emoji: '🐱', en: 'Cat', pt: 'Gato' },
    { emoji: '💧', en: 'Water', pt: 'Água' },
    { emoji: '🍎', en: 'Apple', pt: 'Maçã' },
    { emoji: '🍌', en: 'Banana', pt: 'Banana' },
    { emoji: '🍞', en: 'Bread', pt: 'Pão' },
    { emoji: '🧀', en: 'Cheese', pt: 'Queijo' },
    { emoji: '🥩', en: 'Meat', pt: 'Carne' },
    { emoji: '🍚', en: 'Rice', pt: 'Arroz' },
    { emoji: '🥛', en: 'Milk', pt: 'Leite' },
    { emoji: '🍵', en: 'Tea', pt: 'Chá' },
    { emoji: '🥚', en: 'Egg', pt: 'Ovo' },
    { emoji: '🍰', en: 'Cake', pt: 'Bolo' },
    { emoji: '🍕', en: 'Pizza', pt: 'Pizza' },
    { emoji: '🍔', en: 'Burger', pt: 'Hambúrguer' },
    { emoji: '🍟', en: 'Fries', pt: 'Batata frita' },
    { emoji: '🗣️', en: 'Head', pt: 'Cabeça' },
    { emoji: '👁️', en: 'Eye', pt: 'Olho' },
    { emoji: '👂', en: 'Ear', pt: 'Orelha' },
    { emoji: '👃', en: 'Nose', pt: 'Nariz' },
    { emoji: '👄', en: 'Mouth', pt: 'Boca' },
    { emoji: '✋', en: 'Hand', pt: 'Mão' },
    { emoji: '💪', en: 'Arm', pt: 'Braço' },
    { emoji: '🦵', en: 'Leg', pt: 'Perna' },
    { emoji: '🦶', en: 'Foot', pt: 'Pé' },
    { emoji: '❤️', en: 'Heart', pt: 'Coração' },
    { emoji: '☀️', en: 'Sun', pt: 'Sol' },
    { emoji: '🌙', en: 'Moon', pt: 'Lua' },
    { emoji: '⭐', en: 'Star', pt: 'Estrela' },
    { emoji: '🌳', en: 'Tree', pt: 'Árvore' },
    { emoji: '🌸', en: 'Flower', pt: 'Flor' },
    { emoji: '🌊', en: 'Sea', pt: 'Mar' },
    { emoji: '🌧️', en: 'Rain', pt: 'Chuva' },
    { emoji: '🔥', en: 'Fire', pt: 'Fogo' },
    { emoji: '🏠', en: 'House', pt: 'Casa' },
    { emoji: '🏫', en: 'School', pt: 'Escola' },
    { emoji: '🏙️', en: 'City', pt: 'Cidade' },
    { emoji: '🚗', en: 'Car', pt: 'Carro' },
    { emoji: '✈️', en: 'Plane', pt: 'Avião' },
    { emoji: '🛣️', en: 'Street', pt: 'Rua' },
    { emoji: '🏖️', en: 'Beach', pt: 'Praia' },
    { emoji: '🍺', en: 'Beer', pt: 'Cerveja' },
    { emoji: '🐶', en: 'Dog', pt: 'Cachorro' },
    { emoji: '🐱', en: 'Cat', pt: 'Gato' },
    { emoji: '🐦', en: 'Bird', pt: 'Pássaro' },
    { emoji: '🐟', en: 'Fish', pt: 'Peixe' },
    { emoji: '🐴', en: 'Horse', pt: 'Cavalo' },
    { emoji: '🐄', en: 'Cow', pt: 'Vaca' },
    { emoji: '🐷', en: 'Pig', pt: 'Porco' },
    { emoji: '🐔', en: 'Chicken', pt: 'Galinha' },
    { emoji: '🐒', en: 'Monkey', pt: 'Macaco' },
    { emoji: '🐛', en: 'Bug', pt: 'Inseto' }
];

const feedContainer = document.getElementById('feed');
const instruction = document.getElementById('instruction');
const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const synthesis = window.speechSynthesis;
let availableVoices = [];

function normalizeKey(en, pt) {
    return `${en.trim().toLowerCase()}|${pt.trim().toLowerCase()}`;
}

function getUniqueWords(list) {
    const seen = new Set();
    return list.filter(word => {
        const key = normalizeKey(word.en, word.pt);
        if (seen.has(key)) {
            return false;
        }
        seen.add(key);
        return true;
    });
}

function loadVoices() {
    availableVoices = synthesis.getVoices();
}

function findBestVoice(lang = 'en-US') {
    if (!availableVoices.length) {
        return null;
    }

    const preferred = availableVoices.find(voice =>
        voice.lang === lang &&
        /(google|samantha|zira|female)/i.test(voice.name)
    );

    if (preferred) {
        return preferred;
    }

    return availableVoices.find(voice => voice.lang === lang) || availableVoices[0];
}

function speakText(text) {
    if (!speechSupported) {
        return;
    }

    synthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    const voice = findBestVoice(utterance.lang);
    if (voice) {
        utterance.voice = voice;
    }

    synthesis.speak(utterance);
}

function hideInstruction() {
    instruction.classList.add('hidden');
}

function createCard(word) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'word-card';
    card.setAttribute('aria-label', `Ouvir e mostrar tradução de ${word.en}`);

    card.innerHTML = `
        <span class="emoji" aria-hidden="true">${word.emoji}</span>
        <div class="english-container">
            <div class="english" lang="en">${word.en}</div>
            <span class="audio-icon" aria-hidden="true">🔊</span>
        </div>
        <div class="portuguese">${word.pt}</div>
    `;

    card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        speakText(word.en);
    });

    return card;
}

function initializeFeed() {
    const uniqueWords = getUniqueWords(words);
    uniqueWords.forEach(wordObj => {
        feedContainer.appendChild(createCard(wordObj));
    });
}

function enableVoiceSupport() {
    if (!speechSupported) {
        console.warn('Speech Synthesis não está disponível neste navegador.');
        return;
    }

    loadVoices();
    synthesis.onvoiceschanged = loadVoices;
}

window.addEventListener('DOMContentLoaded', () => {
    initializeFeed();
    enableVoiceSupport();
    window.addEventListener('scroll', hideInstruction, { once: true, passive: true });
    feedContainer.addEventListener('click', hideInstruction, { once: true });
});
