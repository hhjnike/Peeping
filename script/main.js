const story = document.querySelector(".story");
const storyFrame = document.querySelector(".story_frame");
const introScene = document.querySelector(".scene_intro");
const scenes = document.querySelectorAll(".scene");

const isMobile = window.matchMedia(
    "(max-width: 767px)"
).matches;

const theoryScence = document.querySelector(
    ".scene_theory"
);

const storySteps = [
    document.querySelector(".scene_intro"),
    document.querySelector(".scene_intro"),
    document.querySelector(".scene_definition"),

    theoryScene,
    ...(isMobile ? [theoryScene] : []),

    document.querySelector(".scene_dano"),
    document.querySelector(".scene_night"),
    document.querySelector(".scene_question"),
    document.querySelector(".scene_archive")
];

let currentStep = -1;
let isTicking = false;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function updateStory() {
    const storyTop = story.offsetTop;

    const scrollDistance =
        story.offsetHeight - window.innerHeight;
    
    const currentScroll =
        window.scrollY - storyTop;
    
    const progress = clamp(
        currentScroll / scrollDistance,
        0,
        1
    );

    const stepIndex = Math.min(
        storySteps.length - 1,
        Math.floor(progress * storySteps.length)
    );

if (stepIndex === currentStep) {
    isTicking = false;
    return;
}

    currentStep = stepIndex;

    const activeScene = storySteps[stepIndex];

    scenes.forEach(function (scene){
        scene.classList.toggle(
            "is_active",
            scene === activeScene
        );
    });

    introScene.classList.toggle(
        "is_second",
        stepIndex === 1
    );

    isTicking = false;
}

function requestStoryUpdate() {
    if (isTicking) {
        return;
    }

    isTicking = true;

    window.requestAnimationFrame(updateStory);
}

function updateSpotlight(event) {
    const activeScene =
        document.querySelector(".scene.is_active");

    if (!activeScene) {
        return;
    }

    const activeArtwork =
        activeScene.querySelector(".spotlight_artwork");

    if (!activeArtwork) {
        return;
    }

    const frameRect =
        storyFrame.getBoundingClientRect();

    const pointerX =
        event.clientX - frameRect.left;

    const pointerY =
        event.clientY - frameRect.top;

    const xPercent =
        clamp(
            pointerX / frameRect.width * 100,
            5,
            95
        );

    const yPercent =
        clamp(
            pointerY / frameRect.height * 100,
            5,
            95
        );

    activeArtwork.style.setProperty(
        "--spot-x",
        `${xPercent}%`
    );

    activeArtwork.style.setProperty(
        "--spot-y",
        `${yPercent}%`
    );
}

storyFrame.addEventListener(
    "pointermove",
    updateSpotlight
);

storyFrame.addEventListener(
    "pointerdown",
    updateSpotlight
);

window.addEventListener(
    "scroll",
    requestStoryUpdate,
    { passive: true }
);

window.addEventListener(
    "resize",
    requestStoryUpdate
);

updateStory();

const archiveItems =
    document.querySelectorAll(".archive_item");

const archiveDetail =
    document.querySelector("#archiveDetail");

const archiveDetailImage =
    document.querySelector("#archiveDetailImage");

const archiveclose =
    document.querySelector("#archiveClose");

function openArchive(item) {
    const imagePath = item.dataset.detail;

    archiveDetailImage.src = imagePath;

    archiveDetail.classList.add("is_open");

    archiveDetail.setAttribute(
        "aria-hidden",
        "false"
    );
}

function closeArchive() {
    archiveDetail.classList.remove("is_open");

    archiveDetail.setAttribute(
        "aria-hidden",
        "true"
    );
}

archiveItems.forEach(function (item) {
    item.addEventListener(
        "click",
        function () {
            openArchive(item);
        }
    );
});

archiveClose.addEventListener(
    "click",
    closeArchive
);

archiveDetail.addEventListener(
    "click",
    function (event) {
        if (event.target === archiveDetail) {
            closeArchive();
        }
    }
);

window.addEventListener(
    "keydown",
    function (event) {
        if (
            event.key === "Escape" &&
            archiveDetail.classList.contains("is_open")
        ) {
            closeArchive();
        }
    }
);
