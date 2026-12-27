
// ==========================================
// НАСТРОЙКИ КНИГИ
// ==========================================

const $ = id => document.getElementById(id);

const relationshipStart = new Date(
    "2023-12-03T00:00:00+05:00"
);

// Дата возвращения Глеба.
// Пока оставляем пустой, позже впишем точную дату.
const meetingDate = null;

const pages = [
    { file: "cover.png", title: "Обложка" },
    { file: "dedication.png", title: "Посвящение" },

    { file: "chapter1.png", title: "Глава 1" },
    { file: "chapter2.png", title: "Глава 2" },
    { file: "chapter3.png", title: "Глава 3" },

    {
        file: "chapter4.png",
        title: "Большая река и маленькая лодочка"
    },
    {
        file: "chapter5.png",
        title: "Глаза, в которых хочется раствориться"
    },
    {
        file: "chapter6.png",
        title: "Если бы наша любовь была песней",
        specialMusic: true
    },
    {
        file: "chapter7.png",
        title: "НУ ЧТО ТУТ ДУМАТЬ?!"
    },
    {
        file: "chapter8.png",
        title: "Бриллиант в человеческом обличии"
    },
    {
        file: "chapter9.png",
        title: "Букет в самый трудный день"
    },
    {
        file: "chapter10.png",
        title: "Пока весь мир принадлежит нам"
    },
    {
        file: "chapter11.png",
        title: "Мечта, спрятанная в коробочке"
    },
    {
        file: "chapter12.png",
        title: "Любовь, которая научилась быть сильнее"
    },
    {
        file: "chapter13.png",
        title: "Сэндвичи, газировка и американские дороги"
    },
    {
        file: "chapter14.png",
        title: "Пока между нами километры",
        meeting: true
    },
    {
        file: "chapter15.png",
        title: "Я верю в тебя"
    },
    {
        file: "chapter16.png",
        title: "Наш 2027 год"
    },
    {
        file: "epilogue.png",
        title: "В любой вселенной я бы выбрала тебя"
    }
];

let currentPage = 0;
let currentScreen = "welcome";
let musicEnabled = true;
let currentMusic = $("backgroundMusic");

const backgroundMusic = $("backgroundMusic");
const chapterMusic = $("chapterMusic");

const mobile = window.matchMedia(
    "(max-width: 700px)"
);

// ==========================================
// СОЗДАЁМ ЗВЁЗДНОЕ НЕБО
// ==========================================

function createStars() {
    const container = $("stars");
    const count = mobile.matches ? 80 : 160;

    container.innerHTML = "";

    for (let i = 0; i < count; i++) {
        const star = document.createElement("div");

        star.className = "star";

        const size = Math.random() * 2.5 + 0.5;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 85 + "%";

        star.style.animationDelay =
            Math.random() * 6 + "s";

        star.style.animationDuration =
            Math.random() * 5 + 2 + "s";

        container.appendChild(star);
    }

    // Падающие звёзды

    for (let i = 0; i < 5; i++) {
        const shooting = document.createElement("div");

        shooting.className = "shooting-star";

        shooting.style.left =
            Math.random() * 70 + "%";

        shooting.style.top =
            Math.random() * 65 + "%";

        shooting.style.animationDelay =
            i * 4 + "s";

        container.appendChild(shooting);
    }
}

// ==========================================
// СВЕТЛЯЧКИ
// ==========================================

function createFireflies() {
    const container = $("fireflies");
    const count = mobile.matches ? 18 : 40;

    container.innerHTML = "";

    for (let i = 0; i < count; i++) {
        const firefly = document.createElement("div");

        firefly.className = "firefly";

        firefly.style.left =
            Math.random() * 100 + "%";

        firefly.style.top =
            35 + Math.random() * 65 + "%";

        firefly.style.animationDelay =
            Math.random() * 12 + "s";

        firefly.style.animationDuration =
            8 + Math.random() * 12 + "s";

        container.appendChild(firefly);
    }
}

// ==========================================
// НОЧНОЙ ЛЕС
// ==========================================

function createForest() {
    document.querySelectorAll(".forest")
        .forEach((forest, layer) => {

        forest.innerHTML = "";

        const count = mobile.matches ? 14 : 30;

        for (let i = 0; i < count; i++) {
            const tree = document.createElement("div");

            tree.className = "tree";

            const height =
                100 + Math.random() * 220;

            tree.style.height = height + "px";

            tree.style.width =
                height * 0.48 + "px";

            tree.style.left =
                i / count * 100 - 3 + "%";

            tree.style.opacity =
                layer === 0 ? 0.65 : 0.95;

            forest.appendChild(tree);
        }
    });
}

// Исправляем порядок слоёв фона

document.body.style.isolation = "isolate";

// ==========================================
// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ
// ==========================================

function showScreen(name) {
    ["welcome", "reader", "finalScreen"]
        .forEach(id => {
            $(id).classList.add("hidden");
        });

    $(name).classList.remove("hidden");

    currentScreen = name;

    $("miniPlayer").classList.toggle(
        "hidden",
        name === "welcome"
    );

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}

// ==========================================
// МУЗЫКА
// ==========================================

const fades = new Map();

function fadeAudio(audio, target, duration = 800) {
    clearInterval(fades.get(audio));

    const startVolume = audio.volume;
    const startTime = performance.now();

    const timer = setInterval(() => {
        const progress = Math.min(
            (performance.now() - startTime) / duration,
            1
        );

        audio.volume = Math.max(
            0,
            Math.min(
                1,
                startVolume +
                (target - startVolume) * progress
            )
        );

        if (progress >= 1) {
            clearInterval(timer);
            fades.delete(audio);

            if (target === 0) {
                audio.pause();
            }
        }
    }, 30);

    fades.set(audio, timer);
}

function updateMusicInterface() {
    const playing =
        !currentMusic.paused && musicEnabled;

    document.body.classList.toggle(
        "music-playing",
        playing
    );

    $("playPauseButton").textContent =
        playing ? "Ⅱ" : "▶";

    $("musicButton").textContent =
        playing ? "♫" : "♪";

    if (currentMusic === chapterMusic) {
        $("currentTrack").textContent =
            "Too Many Nights";

        $("currentArtist").textContent =
            "Metro Boomin";
    } else {
        $("currentTrack").textContent =
            "Paranoid";

        $("currentArtist").textContent =
            "Rich Amiri";
    }
}

function switchMusic(useSpecial = false) {
    const nextMusic = useSpecial
        ? chapterMusic
        : backgroundMusic;

    const previousMusic = currentMusic;

    currentMusic = nextMusic;

    if (!musicEnabled) {
        backgroundMusic.pause();
        chapterMusic.pause();
        updateMusicInterface();
        return;
    }

    if (previousMusic !== nextMusic) {
        fadeAudio(previousMusic, 0, 650);
    }

    clearInterval(fades.get(nextMusic));

    if (nextMusic.paused) {
        nextMusic.volume = 0;
    }

    nextMusic.play()
        .then(() => {
            if (
                currentMusic === nextMusic &&
                musicEnabled
            ) {
                fadeAudio(nextMusic, 0.55, 900);
            } else {
                nextMusic.pause();
            }

            updateMusicInterface();
        })
        .catch(() => {
            updateMusicInterface();
        });

    updateMusicInterface();
}

function toggleMusic() {
    musicEnabled = !musicEnabled;

    if (!musicEnabled) {
        [backgroundMusic, chapterMusic]
            .forEach(audio => {
                clearInterval(fades.get(audio));
                audio.pause();
            });

        updateMusicInterface();
    } else {
        switchMusic(
            currentMusic === chapterMusic
        );
    }
}

$("musicButton").addEventListener(
    "click",
    toggleMusic
);

$("playPauseButton").addEventListener(
    "click",
    toggleMusic
);

[backgroundMusic, chapterMusic]
    .forEach(audio => {
        audio.addEventListener(
            "play",
            updateMusicInterface
        );

        audio.addEventListener(
            "pause",
            updateMusicInterface
        );
    });

// ==========================================
// ЗВУКОВЫЕ ВОЛНЫ
// ==========================================

function createEqualizer() {
    const equalizer = document.createElement("div");

    equalizer.className = "equalizer";

    for (let i = 0; i < 32; i++) {
        const bar = document.createElement("span");

        bar.style.animationDelay =
            Math.random() * 0.8 + "s";

        bar.style.animationDuration =
            0.4 + Math.random() * 0.8 + "s";

        equalizer.appendChild(bar);
    }

    document.querySelector(".track-information")
        .appendChild(equalizer);
}

// ==========================================
// ПЕРЕЛИСТЫВАНИЕ КНИГИ
// ==========================================

// Каждая глава — отдельная страница.
// Так текст будет крупнее и удобнее читать.

function renderPage(direction = "") {
    const page = pages[currentPage];

    const book = $("book");
    const leftPage = $("leftPage");

    book.classList.add("single-page");

    $("rightPage").classList.add("hidden");

    $("leftImage").src =
        "images/" + page.file;

    $("leftImage").alt = page.title;

    // Анимация перелистывания

    leftPage.classList.remove(
        "flip-next",
        "flip-prev"
    );

    void leftPage.offsetWidth;

    if (direction === "next") {
        leftPage.classList.add("flip-next");
    }

    if (direction === "prev") {
        leftPage.classList.add("flip-prev");
    }

    // Номер страницы

    $("pageNumber").textContent =
        `${currentPage + 1} / ${pages.length}`;

    $("progressBar").style.width =
        (currentPage + 1) /
        pages.length * 100 + "%";

    $("prevButton").disabled =
        currentPage === 0;

    $("nextButton").textContent =
        currentPage === pages.length - 1
        ? "♡"
        : "→";

    // Особенная музыкальная глава

    $("specialMusic").classList.toggle(
        "hidden",
        !page.specialMusic
    );

    switchMusic(Boolean(page.specialMusic));

    // Счётчик до возвращения

    $("meetingSection").classList.toggle(
        "hidden",
        !page.meeting || !meetingDate
    );

    // Активная глава в оглавлении

    document.querySelectorAll(".chapter-item")
        .forEach((item, index) => {
            item.classList.toggle(
                "active",
                index === currentPage
            );
        });

    // Предварительная загрузка следующей страницы

    if (currentPage + 1 < pages.length) {
        const image = new Image();

        image.src =
            "images/" + pages[currentPage + 1].file;
    }

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}

function nextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        renderPage("next");
    } else {
        openFinal();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        renderPage("prev");
    }
}

$("nextButton").addEventListener(
    "click",
    nextPage
);

$("prevButton").addEventListener(
    "click",
    prevPage
);

// ==========================================
// ОТКРЫТИЕ КНИГИ
// ==========================================

$("openBook").addEventListener("click", () => {
    currentPage = 0;
    musicEnabled = true;

    showScreen("reader");
    renderPage("next");
});

// Возвращение на главный экран

$("homeButton").addEventListener("click", () => {
    [backgroundMusic, chapterMusic]
        .forEach(audio => {
            clearInterval(fades.get(audio));
            audio.pause();
        });

    updateMusicInterface();
    showScreen("welcome");
});

// ==========================================
// ОГЛАВЛЕНИЕ
// ==========================================

function createContents() {
    const list = $("chaptersList");

    list.innerHTML = "";

    pages.forEach((page, index) => {
        const button = document.createElement("button");

        button.className = "chapter-item";

        button.textContent =
            `${String(index + 1).padStart(2, "0")} — ${page.title}`;

        button.addEventListener("click", () => {
            currentPage = index;

            $("contentsModal").classList.add(
                "hidden"
            );

            showScreen("reader");
            renderPage("next");
        });

        list.appendChild(button);
    });
}

$("contentsButton").addEventListener("click", () => {
    $("contentsModal").classList.remove("hidden");
});

$("closeContents").addEventListener("click", () => {
    $("contentsModal").classList.add("hidden");
});

$("contentsModal").addEventListener("click", event => {
    if (event.target === $("contentsModal")) {
        $("contentsModal").classList.add("hidden");
    }
});

// ==========================================
// УПРАВЛЕНИЕ КЛАВИАТУРОЙ
// ==========================================

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        $("contentsModal").classList.add("hidden");
    }

    if (currentScreen !== "reader") return;

    if (
        !$("contentsModal").classList.contains("hidden")
    ) return;

    if (event.key === "ArrowRight") {
        nextPage();
    }

    if (event.key === "ArrowLeft") {
        prevPage();
    }
});

// ==========================================
// ПЕРЕЛИСТЫВАНИЕ ПАЛЬЦЕМ НА ТЕЛЕФОНЕ
// ==========================================

let touchStartX = 0;
let touchStartY = 0;

$("book").addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

$("book").addEventListener("touchend", event => {
    const differenceX =
        touchStartX - event.changedTouches[0].screenX;

    const differenceY =
        touchStartY - event.changedTouches[0].screenY;

    if (
        Math.abs(differenceX) > 65 &&
        Math.abs(differenceX) > Math.abs(differenceY)
    ) {
        if (differenceX > 0) {
            nextPage();
        } else {
            prevPage();
        }
    }
}, { passive: true });

// ==========================================
// СКОЛЬКО ДНЕЙ МЫ ВМЕСТЕ
// ==========================================

function updateRelationshipCounter() {
    const difference =
        Date.now() - relationshipStart.getTime();

    const days = Math.max(
        0,
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        )
    );

    $("relationshipDays").textContent =
        days.toLocaleString("ru-RU");
}

// ==========================================
// СЧЁТЧИК ДО ВСТРЕЧИ
// ==========================================

function updateMeetingCounter() {
    if (!meetingDate) return;

    const difference =
        meetingDate.getTime() - Date.now();

    if (difference <= 0) {
        document.querySelector(".countdown")
            .classList.add("hidden");

        $("meetingMessage").textContent =
            "Наконец-то наступил день нашей встречи! ♡";

        return;
    }

    const seconds = Math.floor(difference / 1000);

    const days = Math.floor(seconds / 86400);

    const hours =
        Math.floor(seconds % 86400 / 3600);

    const minutes =
        Math.floor(seconds % 3600 / 60);

    const remainingSeconds = seconds % 60;

    $("meetingDays").textContent =
        String(days).padStart(2, "0");

    $("meetingHours").textContent =
        String(hours).padStart(2, "0");

    $("meetingMinutes").textContent =
        String(minutes).padStart(2, "0");

    $("meetingSeconds").textContent =
        String(remainingSeconds).padStart(2, "0");
}

// ==========================================
// СЕКРЕТНЫЕ ПОСЛАНИЯ ОТ МИЛЕНЫ
// ==========================================

const secretMessages = [
    "Я бы сейчас очень хотела тебя обнять. ♡",

    "Ты мой самый любимый человек во всей Вселенной.",

    "НУ ЧТО ТУТ ДУМАТЬ?! Конечно, я люблю тебя!",

    "Не забывай кушать и заботиться о себе, пожалуйста.",

    "Наши американские сэндвичи и газировка ещё впереди.",

    "Горжусь тобой, мой счастливчик.",

    "Мне до безумия нравятся твои красивые глаза.",

    "Спасибо, что ты появился в моей жизни.",

    "Ты моя большая спокойная река, а я твоя маленькая лодочка.",

    "Я верю в тебя и во все твои мечты.",

    "Даже когда между нами километры, я всё равно мысленно рядом.",

    "Хотела себе hazel eyes, а получила целого человека с ними. Повезло же мне!",

    "Однажды мы будем путешествовать по миру под наш любимый плейлист.",

    "Ты мой бриллиант в человеческом обличии.",

    "Люблю твой смех, твои странности и даже твои ночные концерты.",

    "В любой вселенной я бы выбрала тебя.",

    "Ты заслуживаешь быть счастливым каждый день.",

    "Я люблю тебя. Просто за то, что ты есть.",

    "С Новым 2027 годом, мой любимый!",

    "Конец книги. Но не нашей истории. ♡"
];

let lastMessage = -1;

$("secretButton").addEventListener("click", () => {
    let index;

    do {
        index = Math.floor(
            Math.random() * secretMessages.length
        );
    } while (index === lastMessage);

    lastMessage = index;

    const message = $("secretMessage");

    message.classList.remove("message-appear");

    void message.offsetWidth;

    message.textContent = secretMessages[index];

    message.classList.add("message-appear");

    createHeartParticles();
});

// ==========================================
// ЗОЛОТЫЕ ЧАСТИЦЫ ПРИ НАЖАТИИ
// ==========================================

function createHeartParticles() {
    const button = $("secretButton");
    const rect = button.getBoundingClientRect();

    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("div");

        particle.textContent =
            i % 3 === 0 ? "♡" : "✧";

        Object.assign(particle.style, {
            position: "fixed",
            left: rect.left + rect.width / 2 + "px",
            top: rect.top + rect.height / 2 + "px",
            color: "#f5dfa7",
            fontSize: 10 + Math.random() * 15 + "px",
            pointerEvents: "none",
            zIndex: "999",
            textShadow: "0 0 12px #d4af62"
        });

        document.body.appendChild(particle);

        const x = (Math.random() - 0.5) * 280;
        const y = -50 - Math.random() * 180;

        const animation = particle.animate([
            {
                transform: "translate(0, 0) scale(0.5)",
                opacity: 1
            },
            {
                transform: `translate(${x}px, ${y}px) scale(1.3)`,
                opacity: 0
            }
        ], {
            duration: 1000 + Math.random() * 700,
            easing: "ease-out"
        });

        animation.onfinish = () => particle.remove();
    }
}

// ==========================================
// СОЗВЕЗДИЕ В ФОРМЕ СЕРДЦА
// ==========================================

function createHeartStars() {
    const container = $("heartStars");

    container.innerHTML = "";

    for (let i = 0; i < 85; i++) {
        const t = i / 85 * Math.PI * 2;

        const x =
            16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        const star = document.createElement("div");

        star.className = "heart-star";

        star.style.left = 110 + x * 5.5 + "px";
        star.style.top = 90 - y * 5.5 + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        container.appendChild(star);

        star.animate([
            {
                transform: `translate(
                    ${(Math.random() - 0.5) * 400}px,
                    ${(Math.random() - 0.5) * 400}px
                )`,
                opacity: 0
            },
            {
                transform: "translate(0, 0)",
                opacity: 1
            }
        ], {
            duration: 1800 + Math.random() * 1200,
            easing: "ease-out"
        });
    }
}

// ==========================================
// ФИНАЛ КНИГИ
// ==========================================

function openFinal() {
    showScreen("finalScreen");

    switchMusic(false);

    updateRelationshipCounter();

    createHeartStars();
}

$("restartButton").addEventListener("click", () => {
    currentPage = 0;

    showScreen("reader");
    renderPage("next");
});

// ==========================================
// ЗАПУСК ВСЕХ ЭФФЕКТОВ
// ==========================================

createStars();
createFireflies();
createForest();
createContents();
createEqualizer();

updateRelationshipCounter();
updateMeetingCounter();
updateMusicInterface();

setInterval(() => {
    updateRelationshipCounter();
    updateMeetingCounter();
}, 1000);
