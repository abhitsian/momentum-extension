function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const timeString = `${hours}:${minutes.toString().padStart(2, '0')}`;
    document.getElementById('time').textContent = timeString;
}

function updateBackground() {
    const img = new Image();
    img.src = 'https://bingw.jasonzeng.dev/?index=random';
    img.onload = () => {
        document.body.style.backgroundImage = `url(${img.src})`;
    };
}

function updateQuote() {
    const randomIndex = Math.floor(Math.random() * NAVAL_QUOTES.length);
    document.getElementById('quote').textContent = NAVAL_QUOTES[randomIndex];
}

// Update time every second
setInterval(updateTime, 1000);
updateTime();

// Initial updates
updateBackground();
updateQuote(); 