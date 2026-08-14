document.addEventListener("DOMContentLoaded", function () {

    /* ---------------------------------------------------------
       ELEMENT REFERENCES
    --------------------------------------------------------- */
    const homeButton = document.getElementById("homeButton");
    const iconButtons = document.querySelectorAll(".app-icon");
    const screens = document.querySelectorAll(".app-screen");

    const addContacts = document.getElementById("addContacts");
    const removeContacts = document.getElementById("removeContacts");
    const conDiv = document.querySelector(".con-div");
    const addSomeone = document.getElementById("addSomeone");
    const saveContact = document.getElementById("saveContact");
    const cancelContact = document.getElementById("cancelContact");
    const newContactInput = document.getElementById("newContact");

    const fileInput = document.getElementById("fileInput");
    const galleryDiv = document.getElementById("galleryDiv");

    const writeTextarea = document.getElementById("writeTextarea");
    const createNotes = document.getElementById("createNotes");
    const saveWrite = document.getElementById("saveWrite");

    const googleQuery = document.getElementById("googleQuery");
    const searchButton = document.getElementById("searchButton");
    const youtubeQuery = document.getElementById("youtubeQuery");
    const searchButtonYT = document.getElementById("searchButtonYT");

    const gameContainer = document.getElementById("gameContainer");

    /* ---------------------------------------------------------
       SCREEN NAVIGATION
       Every screen (home, icon grid, and every app) shares the
       ".app-screen" class and toggles visibility via ".active".
    --------------------------------------------------------- */
    function getScreen(name) {
        return document.querySelector(`.app-screen[data-screen="${name}"]`);
    }

    function isActive(name) {
        const el = getScreen(name);
        return !!el && el.classList.contains("active");
    }

    function showScreen(name) {
        if (isActive("flappy") && name !== "flappy") unloadFlappyGame();

        screens.forEach((el) => el.classList.remove("active"));

        const target = getScreen(name);
        if (target) target.classList.add("active");

        if (name === "flappy") loadFlappyGame();
    }

    // Tapping an app icon opens that app.
    iconButtons.forEach((btn) => {
        btn.addEventListener("click", () => showScreen(btn.dataset.target));
    });

    // Home button: from the icon grid go back to the clock;
    // from anywhere else (including an open app) go to the icon grid.
    homeButton.addEventListener("click", () => {
        showScreen(isActive("icons") ? "home" : "icons");
    });

    /* ---------------------------------------------------------
       FLAPPY BIRD (loaded only while its screen is open)
    --------------------------------------------------------- */
    function loadFlappyGame() {
        gameContainer.innerHTML = "";
        const gameScript = document.createElement("script");
        gameScript.id = "gameScript";
        gameScript.src = "https://cdn.htmlgames.com/embed.js?game=BraveBird&bgcolor=white";
        gameContainer.appendChild(gameScript);
    }

    function unloadFlappyGame() {
        gameContainer.innerHTML = "";
    }

    /* ---------------------------------------------------------
       CLOCK
    --------------------------------------------------------- */
    function updateTimeAndDate() {
        const now = new Date();
        const pad = (n) => n.toString().padStart(2, "0");

        document.getElementById("currentTime").textContent =
            `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

        document.getElementById("currentDate").textContent =
            `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    }
    updateTimeAndDate();
    setInterval(updateTimeAndDate, 1000);

    /* ---------------------------------------------------------
       CONTACTS
    --------------------------------------------------------- */
    addContacts.addEventListener("click", () => {
        addSomeone.classList.add("active");
    });

    cancelContact.addEventListener("click", () => {
        newContactInput.value = "";
        addSomeone.classList.remove("active");
    });

    saveContact.addEventListener("click", () => {
        const contactName = newContactInput.value.trim();
        if (!contactName) return;

        const row = document.createElement("div");
        row.innerHTML = `<span>${contactName}</span><button class="removeSomeone" style="display:none;">🗑️</button>`;
        conDiv.appendChild(row);

        row.querySelector(".removeSomeone").addEventListener("click", () => row.remove());

        newContactInput.value = "";
        addSomeone.classList.remove("active");
    });

    removeContacts.addEventListener("click", () => {
        document.querySelectorAll(".removeSomeone").forEach((btn) => {
            btn.style.display = btn.style.display === "none" ? "inline" : "none";
        });
    });

    /* ---------------------------------------------------------
       CAMERA -> adds the uploaded photo into the Gallery
    --------------------------------------------------------- */
    fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.src = reader.result;
            galleryDiv.appendChild(img);
        };
        reader.readAsDataURL(file);
    });

    /* ---------------------------------------------------------
       NOTEPAD
    --------------------------------------------------------- */
    createNotes.addEventListener("click", () => {
        const text = writeTextarea.value.trim();
        if (!text) return;

        const note = document.createElement("div");
        const p = document.createElement("p");
        p.textContent = text;
        note.appendChild(p);
        saveWrite.appendChild(note);

        writeTextarea.value = "";
    });

    /* ---------------------------------------------------------
       GOOGLE / YOUTUBE SEARCH
       Both boxes work the same way, just against a different
       search URL, so one helper wires up both of them.
    --------------------------------------------------------- */
    function wireSearch(button, input, urlBase) {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            const query = input.value.trim();
            if (!query) return;
            window.open(urlBase + encodeURIComponent(query));
        });
    }

    wireSearch(searchButton, googleQuery, "https://www.google.com/search?q=");
    wireSearch(searchButtonYT, youtubeQuery, "https://www.youtube.com/results?search_query=");

    /* ---------------------------------------------------------
       SPOTIFLY
       Every song row is built the same way, so it's driven from
       a small data list instead of five near-identical blocks.
    --------------------------------------------------------- */
    let currentAudio = null;
    let currentSongEl = null;

    document.querySelectorAll(".song").forEach((songEl) => {
        const button = songEl.querySelector(".play-btn");
        const audio = new Audio(songEl.dataset.src);

        button.addEventListener("click", () => {
            // stop whatever else was playing
            if (currentAudio && currentAudio !== audio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
                currentSongEl.classList.remove("playing");
                currentSongEl.querySelector(".play-btn").textContent = "Play";
            }

            if (audio.paused) {
                audio.play();
                button.textContent = "Pause";
                songEl.classList.add("playing");
                currentAudio = audio;
                currentSongEl = songEl;
            } else {
                audio.pause();
                button.textContent = "Play";
                songEl.classList.remove("playing");
                currentAudio = null;
                currentSongEl = null;
            }
        });
    });

});