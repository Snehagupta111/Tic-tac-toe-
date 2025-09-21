let boxes = document.querySelectorAll(".box");
let retunBtn = document.querySelectorAll("#return");
let newGameBtn = document.querySelector("#new-btn");
let message = document.querySelector(".message");
let msg = document.querySelector("#msg");
let turnDisplay = document.querySelector("#turn-display");

let turnO = true;

// All possible winning patterns
const winPattern = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

// Update current turn display
const updateTurnDisplay = () => {
    turnDisplay.innerText = turnO ? "O's Turn" : "X's Turn";
};

// Reset the game
const resetBtn = () => {
    turnO = true;
    enableBoxes();
    message.classList.add("hide");
    boxes.forEach(box => {
        box.classList.remove("winner", "x", "o");
    });
    updateTurnDisplay();
};

// Disable all boxes
const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

// Enable all boxes and clear them
const enableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("winner", "x", "o");
    });
};

// Show winner and highlight the winning boxes
const showWinner = (winner, pattern) => {
    msg.innerText = `Won!! Winner is ${winner}`;
    message.classList.remove("hide");
    disableBoxes();
    pattern.forEach(index => boxes[index].classList.add("winner"));
};

// Check for winner or draw
const checkWinner = () => {
    let filledBoxes = 0;
    for (let pattern of winPattern) {
        let [a, b, c] = pattern;
        let pos1Val = boxes[a].innerText;
        let pos2Val = boxes[b].innerText;
        let pos3Val = boxes[c].innerText;

        if (pos1Val && pos1Val === pos2Val && pos2Val === pos3Val) {
            showWinner(pos1Val, pattern);
            return;
        }
    }

    // Check for draw
    boxes.forEach(box => { if (box.innerText !== "") filledBoxes++; });
    if (filledBoxes === boxes.length) {
        msg.innerText = "Draw!!";
        message.classList.remove("hide");
    }
};

// Handle box click
boxes.forEach(box =>
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.classList.add("o");  // Add color class for O
            turnO = false;
        } else {
            box.innerText = "X";
            box.classList.add("x");  // Add color class for X
            turnO = true;
        }
        box.disabled = true;
        updateTurnDisplay();
        checkWinner();
    })
);

// Event listeners for reset/new game buttons
newGameBtn.addEventListener("click", resetBtn);
retunBtn.forEach(btn => btn.addEventListener("click", resetBtn));

// Initialize turn display on page load
updateTurnDisplay();

