let currentMode = null;
let currentStory = null;
let modes = [];
let stories = [];

// Page navigation
function hidAllPages() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
}

function showPage(pageName) {
    hidAllPages();
    document.getElementById(pageName).classList.add('active');
}

function showHomePage() {
    showPage('home-page');
}

function showModesPage() {
    showPage('modes-page');
    loadModes();
}

function showStoriesPage(mode) {
    currentMode = mode;
    showPage('stories-page');
    loadStories(mode);
}

function showGamePage() {
    showPage('game-page');
}

function showResultsPage() {
    showPage('results-page');
}

function showStatsPage() {
    showPage('stats-page');
    loadStats();
}

// Load and display modes
async function loadModes() {
    try {
        const response = await fetch('/api/modes');
        modes = await response.json();
        displayModes();
    } catch (error) {
        console.error('Error loading modes:', error);
    }
}

function displayModes() {
    const container = document.getElementById('modes-grid');
    container.innerHTML = '';

    modes.forEach(mode => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => showStoriesPage(mode);
        
        card.innerHTML = `
            <h3>${mode.name}</h3>
            <p>${mode.description}</p>
            <div class="difficulty">
                <strong>${mode.difficulty}</strong>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Load and display stories
async function loadStories(mode) {
    try {
        const response = await fetch('/api/stories');
        stories = await response.json();
        displayStories(mode);
    } catch (error) {
        console.error('Error loading stories:', error);
    }
}

function displayStories(mode) {
    const container = document.getElementById('stories-grid');
    container.innerHTML = '';

    document.getElementById('mode-display').textContent = `Mode: ${mode.name}`;

    stories.forEach((story, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => startGame(story.id, mode.id);
        
        card.innerHTML = `
            <h3>📖 ${story.name}</h3>
            <p>Click to play this story</p>
        `;
        
        container.appendChild(card);
    });

    // Add random story option
    const randomCard = document.createElement('div');
    randomCard.className = 'card';
    randomCard.onclick = () => startGame(Math.floor(Math.random() * stories.length), mode.id);
    randomCard.innerHTML = `
        <h3>🎲 Random</h3>
        <p>Surprise me!</p>
    `;
    container.appendChild(randomCard);
}

// Start game
async function startGame(storyIdx, modeId) {
    try {
        const response = await fetch('/api/game/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ story_idx: storyIdx, mode_id: modeId })
        });

        if (!response.ok) {
            alert('Error starting game');
            return;
        }

        const data = await response.json();
        displayGame(data);
        showGamePage();
    } catch (error) {
        console.error('Error starting game:', error);
    }
}

// Display game prompts
function displayGame(data) {
    document.getElementById('game-title').textContent = data.story_name;
    document.getElementById('progress').textContent = `${data.total_prompts} words to fill`;
    document.getElementById('mode-badge').textContent = data.mode_name;

    const container = document.getElementById('prompts-container');
    container.innerHTML = '';

    data.prompts.forEach(prompt => {
        const div = document.createElement('div');
        div.className = 'prompt-item';
        
        let hintHtml = '';
        if (prompt.hint) {
            hintHtml = `<div class="prompt-hint">💡 ${prompt.hint}</div>`;
        }

        div.innerHTML = `
            <div class="prompt-label">
                <strong>Enter a ${prompt.clean_name}</strong>
                <span class="prompt-counter">${prompt.index + 1}/${prompt.total}</span>
            </div>
            ${hintHtml}
            <input 
                type="text" 
                class="prompt-input" 
                id="input-${prompt.placeholder}"
                placeholder="Type your word here..."
                autocomplete="off"
            >
        `;
        
        container.appendChild(div);
    });

    if (data.auto_fill_count > 0) {
        const info = document.createElement('div');
        info.style.textAlign = 'center';
        info.style.color = '#666';
        info.style.marginTop = '20px';
        info.innerHTML = `✨ <strong>${data.auto_fill_count} more words</strong> will be auto-filled!`;
        container.appendChild(info);
    }

    // Focus first input
    setTimeout(() => {
        const firstInput = document.querySelector('.prompt-input');
        if (firstInput) firstInput.focus();
    }, 100);
}

// Submit answers
async function submitAnswers() {
    const inputs = document.querySelectorAll('.prompt-input');
    const answers = {};

    inputs.forEach(input => {
        const placeholder = input.id.replace('input-', '');
        answers[placeholder] = input.value;
    });

    try {
        const response = await fetch('/api/game/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ answers })
        });

        if (!response.ok) {
            alert('Error submitting answers');
            return;
        }

        const data = await response.json();
        displayResults(data.story);
        showResultsPage();
    } catch (error) {
        console.error('Error submitting answers:', error);
    }
}

// Display results
function displayResults(story) {
    const resultDiv = document.getElementById('story-result');
    resultDiv.textContent = story;
}

// Load and display stats
async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        const stats = await response.json();

        document.getElementById('stat-games').textContent = stats.games_played;
        document.getElementById('stat-words').textContent = stats.total_words_entered;
        document.getElementById('stat-stories').textContent = stats.stories_completed;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showHomePage();
});

// Allow Enter key to submit in game
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && document.getElementById('game-page').classList.contains('active')) {
        const gameContainer = document.getElementById('game-page');
        if (gameContainer.style.display !== 'none') {
            submitAnswers();
        }
    }
});
