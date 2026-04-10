const fs = require('fs');
let html = fs.readFileSync('c:\\Users\\pbscpg\\Desktop\\Lootbox\\web.html', 'utf8');

// Update createCardHTML to render ratings
html = html.replace(
    /function createCardHTML\(item\) \{/,
    "function createCardHTML(item) {\n            const ratingHtml = item.rating ? `<div style=\"color: #ffb400; font-size: 0.85rem; margin-top: 0.4rem; font-weight: 600;\">★ ${item.rating}</div>` : '';"
);

html = html.replace(
    /<p>\$\{item\.cat\}<\/p>/,
    "<p>${item.cat}</p>\n                    ${ratingHtml}"
);

// Update openDetail to render ratings
html = html.replace(
    /document\.getElementById\('det-cat'\)\.textContent = item\.cat \+ ' • Verified';/,
    "document.getElementById('det-cat').innerHTML = `${item.cat} • Verified ${item.rating ? `<span style=\"color: #ffb400; margin-left:10px;\">★ ${item.rating}</span>` : ''}`;"
);

// Dictionary of expanded descriptive text to append to each app/game/book based on category
const extDesc = {
    'Social Networking': " Experience seamless communication and stay connected with a global community.",
    'Productivity & Tools': " Enhance your daily workflow, stay organized, and boost your overall efficiency.",
    'Entertainment & Video': " Dive into a massive library of high-quality content and endless streaming entertainment.",
    'Music & Audio': " Discover millions of tracks, create personalized playlists, and enjoy high-fidelity sound.",
    'Business & Finance': " Make professional connections, manage your finances securely, and accelerate your career.",
    'Action & Adventure': " Embark on epic journeys, face incredible challenges, and explore vast interactive worlds.",
    'Puzzle & Logic': " Sharpen your mind with challenging mechanics, intricate puzzles, and rewarding gameplay.",
    'Strategy & Tactics': " Plan your moves carefully, outsmart your opponents, and conquer the battlefield.",
    'Arcade Classics': " Relive the nostalgia with addictive, fast-paced action and timeless arcade mechanics.",
    'Multiplayer Masters': " Team up with friends or compete against millions of players in intense competitive matches.",
    'Self-Help': " Unlock your full potential with actionable advice, deep insights, and life-changing habits.",
    'Fantasy': " Immerse yourself in magical realms, rich lore, and unforgettable fantastical adventures.",
    'Sci-Fi': " Journey to the future with mind-bending concepts, advanced technology, and space exploration.",
    'Mystery': " Unravel complex narratives, follow hidden clues, and solve gripping, suspenseful cases."
};

// Iteratively extend the descriptions and inject a realistic static rating for each!
let idCounter = 1;

Object.keys(extDesc).forEach(cat => {
    let regex = new RegExp(`(cat:\\s*'${cat}',\\s*img:\\s*'.*?',\\s*desc:\\s*')(.*?)(')(\\s*\\})`, 'g');
    html = html.replace(regex, (match, prefix, oldDesc, quote, suffix) => {
        let newDesc = oldDesc.trim();
        if (!newDesc.endsWith('.')) newDesc += '.';
        newDesc += extDesc[cat];
        
        // Generate pseudo-random rating based on string hash to make it persistent/stable
        let seed = 0;
        for(let i=0; i<newDesc.length; i++) seed += newDesc.charCodeAt(i);
        let rating = (4.1 + (seed % 9) / 10).toFixed(1); 
        
        return `${prefix}${newDesc}${quote}, rating: ${rating}${suffix}`;
    });
});

fs.writeFileSync('c:\\Users\\pbscpg\\Desktop\\Lootbox\\web.html', html, 'utf8');
console.log("Website Database successfully updated with expanded descriptions and ratings!");
