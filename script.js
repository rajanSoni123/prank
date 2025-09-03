// --- Get references to the HTML elements ---
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionElement = document.getElementById('question');
const subtitleElement = document.getElementById('subtitle');
const gifElement = document.getElementById('gif');
const container = document.querySelector('.container');

// --- Customization Section ---
const randomSubtitles = [
    "Are you absolutely, positively sure?", "Maybe you misclicked? It happens!", "My heart just did a little sad flip-flop.",
    "Take a deep breath and reconsider?", "Is that your final answer? Really?", "I'll be sad, you know...",
];
const pleadingMessages = [
    { message: "Ek aur baar Soch lo! 😠", subtitle: "kyu aisa kar rahe ho 😠", gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnAzeW1yOHk4NHl2MDNydWd2bjB6M2Y4ZGF4eHJuOXhvZ3dpc2t6dSZlcD12MV9pbnRlcm5hbF_naWZfYnlfaWQmY3Q9cw/j2c6d2ri92824/giphy.gif" },
    { message: "Baby Man jao na! Kitna bhav khaogi 😭", subtitle: "bhut glt baat hai yaar😥", gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc29wM3E1c296M21uZW5wZmh4cGk3ZzUzZzh1enVjdGEzNTNhbzA4bSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/p4image/giphy.gif" },
    { message: "This is my last try... please?🥺", subtitle: "I will be very, very sad...", gif: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnd3MnJ0b2J5cDh0N3J0Z3g0MmlzZzNtYWVyM2hnd3h0M253bnQxbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/MeIucAjPKoA120R5s3/giphy.gif" }
];
const yesButtonColors = [
    '#4CAF50', '#45a049', '#3e8e41', '#337a36', '#2a652c', '#1e4d22'
];

// --- Logic ---
let noClickCount = 0;

function moveNoButton() {
    const containerRect = container.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();
    const yesBtnRect = yesBtn.getBoundingClientRect();
    let newTop, newLeft;
    let isOverlapping;
    let attempts = 0; // Safety counter

    do {
        newTop = Math.random() * (containerRect.height - noBtnRect.height);
        newLeft = Math.random() * (containerRect.width - noBtnRect.width);

        const noBtnFutureLeft = newLeft + containerRect.left;
        const noBtnFutureTop = newTop + containerRect.top;
        
        isOverlapping = (
            noBtnFutureLeft < yesBtnRect.right &&
            noBtnFutureLeft + noBtnRect.width > yesBtnRect.left &&
            noBtnFutureTop < yesBtnRect.bottom &&
            noBtnFutureTop + noBtnRect.height > yesBtnRect.top
        );

        attempts++;
        // Failsafe to prevent a potential infinite loop
        if (attempts > 100) {
            break; 
        }

    } while (isOverlapping);

    noBtn.style.position = 'absolute';
    noBtn.style.top = `${newTop}px`;
    noBtn.style.left = `${newLeft}px`;
}

noBtn.addEventListener('click', () => {
    noClickCount++;
    if (noClickCount < yesButtonColors.length) {
        yesBtn.style.backgroundColor = yesButtonColors[noClickCount];
    }
    if (noClickCount <= 4) {
        questionElement.textContent = "Please think again! 🤔";
        const randomIndex = Math.floor(Math.random() * randomSubtitles.length);
        subtitleElement.textContent = randomSubtitles[randomIndex];
        gifElement.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWdseDVzc3E2bnVtcXF2NnduMXZ0eDc1cGJpeHl2OHJwdm1kaGg0dyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/YQ4l2RLuzco5a/giphy.gif";
    }
    if (noClickCount === 4) {
        noBtn.style.transition = 'top 0.4s ease-out, left 0.4s ease-out';
        // --- BUTTON MOVEMENT FIX ---
        // Changed from 'mouseover' to 'mousemove' for more consistent and evasive movement.
        noBtn.addEventListener('mousemove', moveNoButton);
    }
    if (noClickCount > 4) {
        const messageIndex = noClickCount - 5; 
        if (messageIndex < pleadingMessages.length) {
            questionElement.textContent = pleadingMessages[messageIndex].message;
            subtitleElement.textContent = pleadingMessages[messageIndex].subtitle;
            gifElement.src = pleadingMessages[messageIndex].gif;
        } else {
            questionElement.textContent = "You're being mean now! 😠";
            subtitleElement.textContent = "Just click yes... please.";
            gifElement.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTVoNTVqdGR1dGRiZjV0MWp0d2trb3o4Zm82cG5zbXE0a2I0ZzVocyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/OPU6ag9yTMfxC/giphy.gif";
        }
    }
});

yesBtn.addEventListener('click', () => {
    questionElement.textContent = "Hehehehe, I knew it! Love you a lot 😘";
    subtitleElement.textContent = "";
    gifElement.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExejVsdW52ZHFuNXVrdWgyd2V5bm1wZTNjcHk4ZnJzYjY0ZzVnaXF1eSZlcD12MV9pbnRlcm5hbF_naWZfYnlfaWQmY3Q9cw/G3va3vJgS6exW/giphy.gif";
    
    // Hide BOTH buttons after the final choice.
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
});