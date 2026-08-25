// ==========================================
// MEDITATION APPLICATION
// ==========================================


// ===============================
// DOM ELEMENTS
// ===============================

const timerElement = document.getElementById("timer");

const statusElement = document.getElementById("status");

const percentageElement =
    document.getElementById("percentage");

const progressFill =
    document.getElementById("progressFill");

const walker =
    document.getElementById("walker");

const startBtn =
    document.getElementById("startBtn");

const pauseBtn =
    document.getElementById("pauseBtn");

const resetBtn =
    document.getElementById("resetBtn");

const customMinutes =
    document.getElementById("customMinutes");

const setCustomBtn =
    document.getElementById("setCustomBtn");

const timeButtons =
    document.querySelectorAll(".time-btn");

const halfMilestone =
    document.getElementById("halfMilestone");

const completeMilestone =
    document.getElementById("completeMilestone");

const popupOverlay =
    document.getElementById("popupOverlay");

const popupIcon =
    document.getElementById("popupIcon");

const popupTitle =
    document.getElementById("popupTitle");

const popupMessage =
    document.getElementById("popupMessage");

const popupBtn =
    document.getElementById("popupBtn");


// ===============================
// VARIABLES
// ===============================

let totalSeconds = 5 * 60;

let remainingSeconds = totalSeconds;

let timerInterval = null;

let isRunning = false;

let halfCompleted = false;


// ===============================
// FORMAT TIME
// ===============================

function formatTime(seconds) {

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        seconds % 60;


    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
    );
}


// ===============================
// UPDATE TIMER
// ===============================

function updateTimer() {

    timerElement.textContent =
        formatTime(remainingSeconds);


    // Calculate percentage completed

    const elapsed =
        totalSeconds - remainingSeconds;


    let percentage =
        (elapsed / totalSeconds) * 100;


    percentage =
        Math.min(100, Math.max(0, percentage));


    percentageElement.textContent =
        Math.floor(percentage) + "%";


    progressFill.style.width =
        percentage + "%";


    // Move walking person

    moveWalker(percentage);


    // Activate milestones

    updateMilestones(percentage);
}


// ===============================
// MOVE WALKING MAN
// ===============================

function moveWalker(percentage) {

    const walkingArea =
        document.querySelector(".walking-area");


    if (!walkingArea) {
        return;
    }


    const walkerWidth =
        walker.offsetWidth;


    const availableWidth =
        walkingArea.clientWidth -
        walkerWidth;


    const position =
        availableWidth * (percentage / 100);


    walker.style.left =
        position + "px";
}


// ===============================
// UPDATE MILESTONES
// ===============================

function updateMilestones(percentage) {

    if (percentage >= 25) {

        document
            .querySelectorAll(".milestone-circle")[0]
            .classList.add("active");
    }


    if (percentage >= 50) {

        halfMilestone.classList.add("active");
    }


    if (percentage >= 75) {

        document
            .querySelectorAll(".milestone-circle")[2]
            .classList.add("active");
    }


    if (percentage >= 100) {

        completeMilestone.classList.add("active");
    }
}


// ===============================
// START MEDITATION
// ===============================

function startMeditation() {

    if (remainingSeconds <= 0) {
        return;
    }


    if (isRunning) {
        return;
    }


    isRunning = true;


    statusElement.textContent =
        "Meditation in progress...";


    startBtn.disabled = true;

    pauseBtn.disabled = false;


    timerInterval =
        setInterval(() => {

            if (remainingSeconds > 0) {

                remainingSeconds--;

                updateTimer();


                checkHalfway();


            } else {

                completeMeditation();

            }

        }, 1000);
}


// ===============================
// HALF WAY CHECK
// ===============================

function checkHalfway() {

    const elapsed =
        totalSeconds - remainingSeconds;


    const percentage =
        (elapsed / totalSeconds) * 100;


    if (
        percentage >= 50 &&
        !halfCompleted
    ) {

        halfCompleted = true;


        showPopup(
            "🧘",
            "Halfway Completed!",
            "Amazing! You have successfully completed half of your meditation. Keep breathing and continue your journey.",
            "Continue Meditation"
        );
    }
}


// ===============================
// COMPLETE MEDITATION
// ===============================

function completeMeditation() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    remainingSeconds = 0;


    updateTimer();


    statusElement.textContent =
        "Meditation completed! 🎉";


    startBtn.disabled = true;

    pauseBtn.disabled = true;


    showPopup(
        "🏆",
        "Meditation Complete!",
        "Congratulations! You successfully completed your full meditation session. Take a moment to appreciate yourself.",
        "Done"
    );
}


// ===============================
// PAUSE
// ===============================

function pauseMeditation() {

    if (!isRunning) {
        return;
    }


    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;


    statusElement.textContent =
        "Meditation paused";


    startBtn.disabled = false;

    pauseBtn.disabled = true;
}


// ===============================
// RESET
// ===============================

function resetMeditation() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    halfCompleted = false;


    remainingSeconds = totalSeconds;


    statusElement.textContent =
        "Ready to meditate";


    startBtn.disabled = false;

    pauseBtn.disabled = true;


    progressFill.style.width = "0%";

    percentageElement.textContent = "0%";


    walker.style.left = "0px";


    document
        .querySelectorAll(".milestone-circle")
        .forEach(circle => {

            circle.classList.remove("active");

        });


    updateTimer();
}


// ===============================
// SET MEDITATION TIME
// ===============================

function setMeditationTime(minutes) {

    if (
        !minutes ||
        minutes < 1 ||
        minutes > 180
    ) {
        alert(
            "Please enter a meditation time between 1 and 180 minutes."
        );

        return;
    }


    // Stop existing timer

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    halfCompleted = false;


    // Set new time

    totalSeconds =
        Math.floor(minutes * 60);

    remainingSeconds =
        totalSeconds;


    statusElement.textContent =
        "Ready to meditate";


    startBtn.disabled = false;

    pauseBtn.disabled = true;


    // Remove active states

    timeButtons.forEach(button => {

        button.classList.remove("active");

    });


    updateTimer();
}


// ===============================
// PRESET TIME BUTTONS
// ===============================

timeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const minutes =
                Number(
                    button.dataset.minutes
                );


            timeButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            customMinutes.value = "";


            setMeditationTime(minutes);

        }
    );

});


// ===============================
// CUSTOM TIME
// ===============================

setCustomBtn.addEventListener(
    "click",
    () => {

        const minutes =
            Number(customMinutes.value);


        if (!minutes) {

            alert(
                "Please enter meditation time."
            );

            return;
        }


        setMeditationTime(minutes);

    }
);


// ===============================
// START BUTTON
// ===============================

startBtn.addEventListener(
    "click",
    startMeditation
);


// ===============================
// PAUSE BUTTON
// ===============================

pauseBtn.addEventListener(
    "click",
    pauseMeditation
);


// ===============================
// RESET BUTTON
// ===============================

resetBtn.addEventListener(
    "click",
    resetMeditation
);


// ===============================
// POPUP
// ===============================

function showPopup(
    icon,
    title,
    message,
    buttonText
) {

    popupIcon.textContent = icon;

    popupTitle.textContent = title;

    popupMessage.textContent = message;

    popupBtn.textContent = buttonText;


    popupOverlay.classList.add("show");
}


// ===============================
// CLOSE POPUP
// ===============================

popupBtn.addEventListener(
    "click",
    () => {

        popupOverlay.classList.remove(
            "show"
        );

    }
);


// ===============================
// CLOSE POPUP WHEN CLICK OUTSIDE
// ===============================

popupOverlay.addEventListener(
    "click",
    (event) => {

        if (
            event.target === popupOverlay
        ) {

            popupOverlay.classList.remove(
                "show"
            );

        }

    }
);


// ===============================
// INITIALIZE APP
// ===============================

updateTimer();
