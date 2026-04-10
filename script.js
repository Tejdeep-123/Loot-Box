// ======================== 📸 SLIDER CONFIGURATION - EASILY EDIT HERE ========================
const slidesData = [
    {
        img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=80',
        title: 'Trending Games 2026',
        description: 'Discover the hottest action, RPG, and multiplayer games',
        link: '#games'
    },
    {
        img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1400&q=80',
        title: 'Must Have Social Apps',
        description: 'Stay connected with top-rated social media apps',
        link: '#apps'
    },
    {
        img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80',
        title: 'Top Action Picks',
        description: 'High-octane games that will keep you on the edge',
        link: '#games'
    },
    {
        img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
        title: 'Productivity Powerhouses',
        description: 'Boost your workflow with essential apps',
        link: '#apps'
    },
    {
        img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80',
        title: 'Bestselling Books',
        description: 'Immerse yourself in trending reads',
        link: '#books'
    },
    {
        img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1400&q=80',
        title: 'New Arrivals',
        description: 'Fresh games and apps just added!',
        link: '#home'
    }
];
// ===========================================================================================

const fallbackIcon = (name) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=150`;

const dbApps = [
    // Social Networking
    { id: 'a1', name: 'WhatsApp', cat: 'Social Networking', img: 'https://www.google.com/s2/favicons?domain=whatsapp.com&sz=256', desc: 'Secure communication app. Experience seamless communication and stay connected with a global community.', rating: 4.8 },
    { id: 'a2', name: 'Instagram', cat: 'Social Networking', img: 'https://www.google.com/s2/favicons?domain=instagram.com&sz=256', desc: 'Connect with friends. Experience seamless communication and stay connected with a global community.', rating: 4.5 },
    { id: 'a3', name: 'TikTok', cat: 'Social Networking', img: 'https://www.google.com/s2/favicons?domain=tiktok.com&sz=256', desc: 'Short-form videos destination. Experience seamless communication and stay connected with a global community.', rating: 4.7 },
    { id: 'a4', name: 'Snapchat', cat: 'Social Networking', img: 'https://www.google.com/s2/favicons?domain=snapchat.com&sz=256', desc: 'Fast and fun way to share. Experience seamless communication and stay connected with a global community.', rating: 4.3 },
    { id: 'a5', name: 'Facebook', cat: 'Social Networking', img: 'https://www.google.com/s2/favicons?domain=facebook.com&sz=256', desc: 'Stay connected with the world. Experience seamless communication and stay connected with a global community.', rating: 4.2 },
    // Productivity & Tools
    { id: 'a6', name: 'Evernote', cat: 'Productivity & Tools', img: 'https://www.google.com/s2/favicons?domain=evernote.com&sz=256', desc: 'Note taking and organization. Enhance your daily workflow, stay organized, and boost your overall efficiency.', rating: 4.4 },
    { id: 'a7', name: 'Notion', cat: 'Productivity & Tools', img: 'https://www.google.com/s2/favicons?domain=notion.so&sz=256', desc: 'All-in-one workspace. Enhance your daily workflow, stay organized, and boost your overall efficiency.', rating: 4.9 },
    { id: 'a8', name: 'Todoist', cat: 'Productivity & Tools', img: 'https://www.google.com/s2/favicons?domain=todoist.com&sz=256', desc: 'Task management app. Enhance your daily workflow, stay organized, and boost your overall efficiency.', rating: 4.7 },
    { id: 'a9', name: 'Dropbox', cat: 'Productivity & Tools', img: 'https://www.google.com/s2/favicons?domain=dropbox.com&sz=256', desc: 'Cloud storage and sync. Enhance your daily workflow, stay organized, and boost your overall efficiency.', rating: 4.5 },
    { id: 'a10', name: 'Trello', cat: 'Productivity & Tools', img: 'https://www.google.com/s2/favicons?domain=trello.com&sz=256', desc: 'Visual project management. Enhance your daily workflow, stay organized, and boost your overall efficiency.', rating: 4.6 },
    // Entertainment & Video
    { id: 'a11', name: 'Netflix', cat: 'Entertainment & Video', img: 'https://www.google.com/s2/favicons?domain=netflix.com&sz=256', desc: 'Movies and TV shows. Dive into a massive library of high-quality content and endless streaming entertainment.', rating: 4.8 },
    { id: 'a12', name: 'YouTube', cat: 'Entertainment & Video', img: 'https://www.google.com/s2/favicons?domain=youtube.com&sz=256', desc: 'Online video platform. Dive into a massive library of high-quality content and endless streaming entertainment.', rating: 4.9 },
    { id: 'a13', name: 'Disney+', cat: 'Entertainment & Video', img: 'https://www.google.com/s2/favicons?domain=disneyplus.com&sz=256', desc: 'Streaming movies and series. Dive into a massive library of high-quality content and endless streaming entertainment.', rating: 4.6 },
    { id: 'a14', name: 'Hulu', cat: 'Entertainment & Video', img: 'https://www.google.com/s2/favicons?domain=hulu.com&sz=256', desc: 'Watch premium TV shows. Dive into a massive library of high-quality content and endless streaming entertainment.', rating: 4.4 },
    { id: 'a15', name: 'Twitch', cat: 'Entertainment & Video', img: 'https://www.google.com/s2/favicons?domain=twitch.tv&sz=256', desc: 'Live streaming for gamers. Dive into a massive library of high-quality content and endless streaming entertainment.', rating: 4.5 },
    // Music & Audio
    { id: 'a16', name: 'Spotify', cat: 'Music & Audio', img: 'https://www.google.com/s2/favicons?domain=spotify.com&sz=256', desc: 'Listen to music. Discover millions of tracks, create personalized playlists, and enjoy high-fidelity sound.', rating: 4.8 },
    { id: 'a17', name: 'SoundCloud', cat: 'Music & Audio', img: 'https://www.google.com/s2/favicons?domain=soundcloud.com&sz=256', desc: 'Discover new independent tracks. Discover millions of tracks, create personalized playlists, and enjoy high-fidelity sound.', rating: 4.4 },
    { id: 'a18', name: 'Apple Music', cat: 'Music & Audio', img: 'https://www.google.com/s2/favicons?domain=apple.com&sz=256', desc: 'Premium ad-free audio. Discover millions of tracks, create personalized playlists, and enjoy high-fidelity sound.', rating: 4.7 },
    { id: 'a19', name: 'Pandora', cat: 'Music & Audio', img: 'https://www.google.com/s2/favicons?domain=pandora.com&sz=256', desc: 'Personalized radio. Discover millions of tracks, create personalized playlists, and enjoy high-fidelity sound.', rating: 4.2 },
    { id: 'a20', name: 'Tidal', cat: 'Music & Audio', img: 'https://www.google.com/s2/favicons?domain=tidal.com&sz=256', desc: 'High fidelity sound. Discover millions of tracks, create personalized playlists, and enjoy high-fidelity sound.', rating: 4.3 },
    // Business & Finance
    { id: 'a21', name: 'Zoom', cat: 'Business & Finance', img: 'https://www.google.com/s2/favicons?domain=zoom.us&sz=256', desc: 'Video conferencing. Make professional connections, manage your finances securely, and accelerate your career.', rating: 4.5 },
    { id: 'a22', name: 'LinkedIn', cat: 'Business & Finance', img: 'https://www.google.com/s2/favicons?domain=linkedin.com&sz=256', desc: 'Professional network. Make professional connections, manage your finances securely, and accelerate your career.', rating: 4.4 },
    { id: 'a23', name: 'Slack', cat: 'Business & Finance', img: 'https://www.google.com/s2/favicons?domain=slack.com&sz=256', desc: 'Business communication. Make professional connections, manage your finances securely, and accelerate your career.', rating: 4.6 },
    { id: 'a24', name: 'PayPal', cat: 'Business & Finance', img: 'https://www.google.com/s2/favicons?domain=paypal.com&sz=256', desc: 'Secure money transfers. Make professional connections, manage your finances securely, and accelerate your career.', rating: 4.7 },
    { id: 'a25', name: 'Robinhood', cat: 'Business & Finance', img: 'https://www.google.com/s2/favicons?domain=robinhood.com&sz=256', desc: 'Stock trading app. Make professional connections, manage your finances securely, and accelerate your career.', rating: 4.2 }
];

const dbGames = [
    // Action & Adventure
    { id: 'g1', name: 'Roblox', cat: 'Action & Adventure', img: 'https://www.google.com/s2/favicons?domain=roblox.com&sz=256', desc: 'Virtual universe. Embark on epic journeys, face incredible challenges, and explore vast interactive worlds.', rating: 4.5 },
    { id: 'g2', name: 'Genshin Impact', cat: 'Action & Adventure', img: 'https://www.google.com/s2/favicons?domain=hoyoverse.com&sz=256', desc: 'Open world RPG. Embark on epic journeys, face incredible challenges, and explore vast interactive worlds.', rating: 4.7 },
    { id: 'g3', name: 'Call of Duty', cat: 'Action & Adventure', img: 'https://www.google.com/s2/favicons?domain=callofduty.com&sz=256', desc: 'First person shooter. Embark on epic journeys, face incredible challenges, and explore vast interactive worlds.', rating: 4.6 },
    { id: 'g4', name: 'PUBG Mobile', cat: 'Action & Adventure', img: 'https://www.google.com/s2/favicons?domain=pubgmobile.com&sz=256', desc: 'Battle Royale. Embark on epic journeys, face incredible challenges, and explore vast interactive worlds.', rating: 4.4 },
    { id: 'g5', name: 'Apex Legends', cat: 'Action & Adventure', img: 'https://www.google.com/s2/favicons?domain=ea.com&sz=256', desc: 'Hero shooter. Embark on epic journeys, face incredible challenges, and explore vast interactive worlds.', rating: 4.5 },
    // Puzzle & Logic
    { id: 'g6', name: 'Candy Crush', cat: 'Puzzle & Logic', img: 'https://www.google.com/s2/favicons?domain=king.com&sz=256', desc: 'Legendary puzzle game. Sharpen your mind with challenging mechanics, intricate puzzles, and rewarding gameplay.', rating: 4.6 },
    { id: 'g7', name: 'Monument Valley', cat: 'Puzzle & Logic', img: 'https://www.google.com/s2/favicons?domain=ustwogames.co.uk&sz=256', desc: 'Surreal exploration. Sharpen your mind with challenging mechanics, intricate puzzles, and rewarding gameplay.', rating: 4.9 },
    { id: 'g8', name: 'Tetris', cat: 'Puzzle & Logic', img: 'https://www.google.com/s2/favicons?domain=tetris.com&sz=256', desc: 'Classic block puzzle. Sharpen your mind with challenging mechanics, intricate puzzles, and rewarding gameplay.', rating: 4.8 },
    { id: 'g9', name: '2048', cat: 'Puzzle & Logic', img: 'https://www.google.com/s2/favicons?domain=play2048.co&sz=256', desc: 'Number sliding. Sharpen your mind with challenging mechanics, intricate puzzles, and rewarding gameplay.', rating: 4.7 },
    { id: 'g10', name: 'Sudoku', cat: 'Puzzle & Logic', img: 'https://www.google.com/s2/favicons?domain=sudoku.com&sz=256', desc: 'Brain training classic. Sharpen your mind with challenging mechanics, intricate puzzles, and rewarding gameplay.', rating: 4.5 },
    // Strategy & Tactics
    { id: 'g11', name: 'Clash of Clans', cat: 'Strategy & Tactics', img: 'https://www.google.com/s2/favicons?domain=supercell.com&sz=256', desc: 'Epic Clan Wars. Plan your moves carefully, outsmart your opponents, and conquer the battlefield.', rating: 4.8 },
    { id: 'g12', name: 'Civilization VI', cat: 'Strategy & Tactics', img: 'https://www.google.com/s2/favicons?domain=civilization.com&sz=256', desc: 'Turn-based strategy. Plan your moves carefully, outsmart your opponents, and conquer the battlefield.', rating: 4.6 },
    { id: 'g13', name: 'Starcraft', cat: 'Strategy & Tactics', img: 'https://www.google.com/s2/favicons?domain=blizzard.com&sz=256', desc: 'Real-time wars. Plan your moves carefully, outsmart your opponents, and conquer the battlefield.', rating: 4.9 },
    { id: 'g14', name: 'Plague Inc', cat: 'Strategy & Tactics', img: 'https://www.google.com/s2/favicons?domain=ndemiccreations.com&sz=256', desc: 'Global pandemic simulation. Plan your moves carefully, outsmart your opponents, and conquer the battlefield.', rating: 4.7 },
    { id: 'g15', name: 'Chess.com', cat: 'Strategy & Tactics', img: 'https://www.google.com/s2/favicons?domain=chess.com&sz=256', desc: 'Play chess online. Plan your moves carefully, outsmart your opponents, and conquer the battlefield.', rating: 4.8 },
    // Arcade Classics
    { id: 'g16', name: 'Minecraft', cat: 'Arcade Classics', img: 'https://www.google.com/s2/favicons?domain=minecraft.net&sz=256', desc: 'Infinite worlds. Relive the nostalgia with addictive, fast-paced action and timeless arcade mechanics.', rating: 4.9 },
    { id: 'g17', name: 'Subway Surfers', cat: 'Arcade Classics', img: 'https://www.google.com/s2/favicons?domain=sybogames.com&sz=256', desc: 'DASH as fast as you can! Relive the nostalgia with addictive, fast-paced action and timeless arcade mechanics.', rating: 4.6 },
    { id: 'g18', name: 'Pac-Man', cat: 'Arcade Classics', img: 'https://www.google.com/s2/favicons?domain=pacman.com&sz=256', desc: 'The retro classic. Relive the nostalgia with addictive, fast-paced action and timeless arcade mechanics.', rating: 4.7 },
    { id: 'g19', name: 'Sonic Dash', cat: 'Arcade Classics', img: 'https://www.google.com/s2/favicons?domain=sega.com&sz=256', desc: 'Endless running. Relive the nostalgia with addictive, fast-paced action and timeless arcade mechanics.', rating: 4.5 },
    { id: 'g20', name: 'Fruit Ninja', cat: 'Arcade Classics', img: 'https://www.google.com/s2/favicons?domain=halfbrick.com&sz=256', desc: 'Slice fruits. Relive the nostalgia with addictive, fast-paced action and timeless arcade mechanics.', rating: 4.4 },
    // Multiplayer Masters
    { id: 'g21', name: 'Among Us', cat: 'Multiplayer Masters', img: 'https://www.google.com/s2/favicons?domain=innersloth.com&sz=256', desc: 'Find the imposter. Team up with friends or compete against millions of players in intense competitive matches.', rating: 4.5 },
    { id: 'g22', name: 'Brawl Stars', cat: 'Multiplayer Masters', img: 'https://www.google.com/s2/favicons?domain=supercell.com&sz=256', desc: '3v3 multiplayer. Team up with friends or compete against millions of players in intense competitive matches.', rating: 4.6 },
    { id: 'g23', name: 'Valorant', cat: 'Multiplayer Masters', img: 'https://www.google.com/s2/favicons?domain=playvalorant.com&sz=256', desc: 'Tactical shooter. Team up with friends or compete against millions of players in intense competitive matches.', rating: 4.8 },
    { id: 'g24', name: 'League of Legends', cat: 'Multiplayer Masters', img: 'https://www.google.com/s2/favicons?domain=leagueoflegends.com&sz=256', desc: 'MOBA masterpiece. Team up with friends or compete against millions of players in intense competitive matches.', rating: 4.7 },
    { id: 'g25', name: 'Fortnite', cat: 'Multiplayer Masters', img: 'https://www.google.com/s2/favicons?domain=epicgames.com&sz=256', desc: 'Build and survive. Team up with friends or compete against millions of players in intense competitive matches.', rating: 4.6 }
];

const dbBooks = [
    // Self-Help & Fantasy
    { id: 'b1', name: 'Atomic Habits', cat: 'Self-Help', img: 'https://covers.openlibrary.org/b/id/10521270-M.jpg', desc: 'Learn how to form good habits. Unlock your full potential with actionable advice, deep insights, and life-changing habits.', rating: 4.9 },
    { id: 'b2', name: 'The Power of Now', cat: 'Self-Help', img: 'https://covers.openlibrary.org/b/id/8259441-M.jpg', desc: 'A guide to spiritual enlightenment. Unlock your full potential with actionable advice, deep insights, and life-changing habits.', rating: 4.6 },
    { id: 'b3', name: 'Mindset', cat: 'Self-Help', img: 'https://covers.openlibrary.org/b/id/7288607-M.jpg', desc: 'The new psychology of success. Unlock your full potential with actionable advice, deep insights, and life-changing habits.', rating: 4.7 },
    { id: 'b4', name: 'Deep Work', cat: 'Self-Help', img: 'https://covers.openlibrary.org/b/id/10275811-M.jpg', desc: 'Focused success in a distracted world. Unlock your full potential with actionable advice, deep insights, and life-changing habits.', rating: 4.8 },
    { id: 'b5', name: 'Essentialism', cat: 'Self-Help', img: 'https://covers.openlibrary.org/b/id/8337775-M.jpg', desc: 'The disciplined pursuit of less. Unlock your full potential with actionable advice, deep insights, and life-changing habits.', rating: 4.6 },
    { id: 'b6', name: 'The Hobbit', cat: 'Fantasy', img: 'https://covers.openlibrary.org/b/id/8406786-M.jpg', desc: 'There and back again. Immerse yourself in magical realms, rich lore, and unforgettable fantastical adventures.', rating: 4.9 },
    { id: 'b7', name: 'Harry Potter', cat: 'Fantasy', img: 'https://covers.openlibrary.org/b/id/10521271-M.jpg', desc: 'The philosopher\'s stone. Immerse yourself in magical realms, rich lore, and unforgettable fantastical adventures.', rating: 4.8 },
    { id: 'b8', name: 'Name of the Wind', cat: 'Fantasy', img: 'https://covers.openlibrary.org/b/id/8259443-M.jpg', desc: 'Day one of the Kingkiller chronicle. Immerse yourself in magical realms, rich lore, and unforgettable fantastical adventures.', rating: 4.7 },
    { id: 'b9', name: 'Way of Kings', cat: 'Fantasy', img: 'https://covers.openlibrary.org/b/id/7288609-M.jpg', desc: 'Book one of the stormlight archive. Immerse yourself in magical realms, rich lore, and unforgettable fantastical adventures.', rating: 4.9 },
    { id: 'b10', name: 'Mistborn', cat: 'Fantasy', img: 'https://covers.openlibrary.org/b/id/10275814-M.jpg', desc: 'The final empire. Immerse yourself in magical realms, rich lore, and unforgettable fantastical adventures.', rating: 4.8 },
    // Sci-Fi
    { id: 'b11', name: 'Dune', cat: 'Sci-Fi', img: 'https://covers.openlibrary.org/b/id/12818861-M.jpg', desc: 'A spice masterpiece. Journey to the future with mind-bending concepts, advanced technology, and space exploration.', rating: 4.9 },
    { id: 'b12', name: 'Neuromancer', cat: 'Sci-Fi', img: 'https://covers.openlibrary.org/b/id/10521272-M.jpg', desc: 'Cyberpunk classic. Journey to the future with mind-bending concepts, advanced technology, and space exploration.', rating: 4.6 },
    { id: 'b13', name: 'Foundation', cat: 'Sci-Fi', img: 'https://covers.openlibrary.org/b/id/8259445-M.jpg', desc: 'Galactic empire falls. Journey to the future with mind-bending concepts, advanced technology, and space exploration.', rating: 4.8 },
    { id: 'b14', name: 'Ender\'s Game', cat: 'Sci-Fi', img: 'https://covers.openlibrary.org/b/id/7288612-M.jpg', desc: 'Child soldiers in space. Journey to the future with mind-bending concepts, advanced technology, and space exploration.', rating: 4.7 },
    { id: 'b15', name: 'Hyperion', cat: 'Sci-Fi', img: 'https://covers.openlibrary.org/b/id/10275815-M.jpg', desc: 'Tales of the Shrike. Journey to the future with mind-bending concepts, advanced technology, and space exploration.', rating: 4.6 },
    // Mystery
    { id: 'b16', name: 'Gone Girl', cat: 'Mystery', img: 'https://covers.openlibrary.org/b/id/12818862-M.jpg', desc: 'A missing wife. Unravel complex narratives, follow hidden clues, and solve gripping, suspenseful cases.', rating: 4.5 },
    { id: 'b17', name: 'The Girl with the Dragon Tattoo', cat: 'Mystery', img: 'https://covers.openlibrary.org/b/id/10521273-M.jpg', desc: 'A hacker investigates. Unravel complex narratives, follow hidden clues, and solve gripping, suspenseful cases.', rating: 4.6 },
    { id: 'b18', name: 'Sherlock Holmes', cat: 'Mystery', img: 'https://covers.openlibrary.org/b/id/8259446-M.jpg', desc: 'The classic detective. Unravel complex narratives, follow hidden clues, and solve gripping, suspenseful cases.', rating: 4.9 },
    { id: 'b19', name: 'And Then There Were None', cat: 'Mystery', img: 'https://covers.openlibrary.org/b/id/7288613-M.jpg', desc: 'Ten people on an island. Unravel complex narratives, follow hidden clues, and solve gripping, suspenseful cases.', rating: 4.8 },
    { id: 'b20', name: 'The Da Vinci Code', cat: 'Mystery', img: 'https://covers.openlibrary.org/b/id/10275816-M.jpg', desc: 'Symbologist uncovers secret. Unravel complex narratives, follow hidden clues, and solve gripping, suspenseful cases.', rating: 4.3 }
];

const allItems = [...dbApps, ...dbGames, ...dbBooks];
let isLoggedIn = false;
let activeItemId = null;
let previousPage = 'home';

// --- Helper Functions --- //
function handleImageError(imgEl, name) {
    imgEl.onerror = null;
    imgEl.src = fallbackIcon(name);
}

function createCardHTML(item) {
    const ratingHtml = item.rating ? `<div style="color: #ffb400; font-size: 0.85rem; margin-top: 0.4rem; font-weight: 600;">★ ${item.rating}</div>` : '';
    return `
        <div class="card" onclick="openDetail('${item.id}')">
            <img src="${item.img}" alt="${item.name}" onerror="handleImageError(this, '${item.name}')">
            <h4>${item.name}</h4>
            <p>${item.cat}</p>
            ${ratingHtml}
        </div>
    `;
}

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const themeBtn = document.getElementById('theme-toggle');
    if (document.body.classList.contains('light-mode')) {
        themeBtn.textContent = '🌙';
    } else {
        themeBtn.textContent = '☀️';
    }
}

// --- Slider Logic --- //
let currentSlideIndex = 0;
let slideInterval;
const sliderElement = document.getElementById('mainSlider');
const dotsContainer = document.getElementById('sliderDots');

function buildSlider() {
    sliderElement.innerHTML = '';
    dotsContainer.innerHTML = '';
    slidesData.forEach((slide, idx) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = 'slide';
        slideDiv.style.backgroundImage = `url(${slide.img})`;
        slideDiv.innerHTML = `
            <div class="slide-content">
                <h2>${slide.title}</h2>
                <p>${slide.description || 'Explore now'}</p>
                ${slide.link ? `<a href="javascript:void(0)" onclick="navigate('${slide.link.substring(1)}')">Discover →</a>` : ''}
            </div>
        `;
        sliderElement.appendChild(slideDiv);

        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.dataset.index = idx;
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        if (i === currentSlideIndex) dot.classList.add('active');
        else dot.classList.remove('active');
    });
}

function goToSlide(index) {
    if (index < 0) index = slidesData.length - 1;
    if (index >= slidesData.length) index = 0;
    currentSlideIndex = index;
    const offset = -currentSlideIndex * 100;
    sliderElement.style.transform = `translateX(${offset}%)`;
    updateDots();
    resetAutoSlide();
}

function nextSlide() { goToSlide(currentSlideIndex + 1); }
function prevSlide() { goToSlide(currentSlideIndex - 1); }

function startAutoSlide() {
    slideInterval = setInterval(() => { nextSlide(); }, 5000);
}
function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// --- Search Logic --- //
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if (query.length > 0) {
        navigate('search-page', true);
        const results = allItems.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.cat.toLowerCase().includes(query)
        );

        const searchContent = document.getElementById('search-content');
        if (results.length > 0) {
            searchContent.innerHTML = results.map(i => createCardHTML(i)).join('');
        } else {
            searchContent.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-size: 1.2rem;">No results found for "${e.target.value}"</p>`;
        }
    } else {
        if (document.getElementById('search-page').classList.contains('active')) {
            navigate('home');
        }
    }
}

// --- Page Rendering Logic --- //
function renderHome() {
    let html = '';

    html += `<h3 class="section-title">Popular Apps</h3><div class="grid-5">`;
    dbApps.slice(0, 5).forEach(item => html += createCardHTML(item));
    html += `</div>`;

    html += `<h3 class="section-title">Popular Games</h3><div class="grid-5">`;
    dbGames.slice(0, 5).forEach(item => html += createCardHTML(item));
    html += `</div>`;

    html += `<h3 class="section-title">Popular Books</h3><div class="grid-5">`;
    dbBooks.slice(0, 5).forEach(item => html += createCardHTML(item));
    html += `</div>`;

    document.getElementById('home-content').innerHTML = html;
}

function renderCategoryPage(containerId, dataArray, categories) {
    let html = '';
    categories.forEach(cat => {
        html += `<h3 class="section-title">${cat}</h3><div class="grid-5">`;
        const items = dataArray.filter(item => item.cat === cat).slice(0, 5);
        items.forEach(item => html += createCardHTML(item));
        html += `</div>`;
    });
    document.getElementById(containerId).innerHTML = html;
}

function renderBooks() {
    const categories = ['Self-Help', 'Fantasy', 'Sci-Fi', 'Mystery'];
    let html = '';
    categories.forEach(cat => {
        html += `<h3 class="section-title">${cat} Collection</h3><div class="grid-5">`;
        const items = dbBooks.filter(item => item.cat === cat).slice(0, 5);
        items.forEach(item => html += createCardHTML(item));
        html += `</div>`;
    });
    document.getElementById('books-content').innerHTML = html;
}

// --- Navigation & Interactions --- //
function navigate(pageId, isSearch = false) {
    document.querySelectorAll('.nav-links a:not(#theme-toggle)').forEach(a => a.classList.remove('active'));
    if (!isSearch && document.getElementById('nav-' + pageId)) {
        document.getElementById('nav-' + pageId).classList.add('active');
    }
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');

    if (pageId !== 'detail' && pageId !== 'profile' && pageId !== 'search-page') {
        previousPage = pageId;
    }
    if (!isSearch) {
        document.getElementById('searchInput').value = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openDetail(itemId) {
    activeItemId = itemId;
    const item = allItems.find(i => i.id === itemId) || allItems[0];
    document.getElementById('det-img').src = item.img;
    document.getElementById('det-img').onerror = function () { handleImageError(this, item.name); };
    document.getElementById('det-name').textContent = item.name;
    document.getElementById('det-cat').innerHTML = `${item.cat} • Verified ${item.rating ? `<span style="color: #ffb400; font-weight: bold; margin-left:10px;">★ ${item.rating}</span>` : ''}`;
    document.getElementById('det-desc').textContent = item.desc;

    const sourceArr = dbApps.some(a => a.id === itemId) ? dbApps : (dbGames.some(g => g.id === itemId) ? dbGames : dbBooks);
    let suggestedItems = sourceArr.filter(i => i.cat === item.cat && i.id !== item.id).slice(0, 5);
    if (suggestedItems.length < 5) {
        const extras = sourceArr.filter(i => i.id !== item.id && !suggestedItems.includes(i)).slice(0, 5 - suggestedItems.length);
        suggestedItems.push(...extras);
    }
    document.getElementById('suggested-content').innerHTML = suggestedItems.map(i => createCardHTML(i)).join('');
    navigate('detail');
}

function goBack() { navigate(previousPage); }

function handleInstall() {
    if (!isLoggedIn) {
        alert("Please login or register to install this app/game.");
        navigate('profile');
        return;
    }
    const overlay = document.getElementById('loading-overlay');
    const loadText = document.getElementById('loading-text');
    loadText.textContent = "Downloading & Installing...";
    overlay.classList.add('active');
    setTimeout(() => {
        loadText.textContent = "Installed Successfully!";
        setTimeout(() => { overlay.classList.remove('active'); }, 1500);
    }, 3000);
}

function handleLogin(e) {
    e.preventDefault();
    const name = document.getElementById('fname').value;
    if (name) {
        isLoggedIn = true;
        const statusDiv = document.getElementById('auth-status');
        statusDiv.style.display = 'block';
        statusDiv.textContent = `Welcome back, ${name}!`;
        setTimeout(() => {
            if (activeItemId) openDetail(activeItemId);
            else goBack();
        }, 1500);
    }
}

// --- Initialization --- //
window.onload = () => {
    buildSlider();
    startAutoSlide();
    renderHome();
    renderCategoryPage('games', dbGames, ['Action & Adventure', 'Puzzle & Logic', 'Strategy & Tactics', 'Arcade Classics', 'Multiplayer Masters']);
    renderCategoryPage('apps', dbApps, ['Social Networking', 'Productivity & Tools', 'Entertainment & Video', 'Music & Audio', 'Business & Finance']);
    renderBooks();
    document.getElementById('prevSlide').addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
    document.getElementById('nextSlide').addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
};