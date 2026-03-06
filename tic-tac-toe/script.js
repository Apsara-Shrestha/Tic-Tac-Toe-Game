let boxes = document.querySelectorAll(".box");                    // Select all game boxes (cells) from the DOM
let resetBtn = document.querySelector("#reset");              // Select the reset button element
let newGameBtn = document.querySelector("#new");              // Select the new game button element
let msgContainer = document.querySelector(".msg-container");      // Select the container that displays the winner message
let msg = document.querySelector("#msg");                         // Select the message element that shows the winner text

let turnO = true;                                                 // Track whose turn it is (true = O's turn, false = X's turn)
let count = 0;                                                    // Counter to track total moves made (used for detecting draws)

const winPatterns = [                                             // Array of all possible winning combinations (indices of boxes)
  [0, 1, 2],                                                      // Top row
  [0, 3, 6],                                                      // Left column
  [0, 4, 8],                                                      // Diagonal top-left to bottom-right
  [1, 4, 7],                                                      // Middle column
  [2, 5, 8],                                                      // Right column
  [2, 4, 6],                                                      // Diagonal top-right to bottom-left
  [3, 4, 5],                                                      // Middle row
  [6, 7, 8],                                                      // Bottom row
];

const resetGame = () => {                                         // Function to reset the game to initial state
  turnO = true;                                                   // Reset to O's turn
  count = 0;                                                      // Reset move counter
  enableBoxes();                                                  // Re-enable all boxes and clear their content
  msgContainer.classList.add("hide");                             // Hide the winner message
};

boxes.forEach((box) => {                                          // Add click event listener to each box
  box.addEventListener("click", () => {
    if (turnO) {                                                  // Check if it's player O's turn
      box.innerText = "O";                                        // Mark the box with O
      turnO = false;                                              // Switch to player X's turn
    } else {                                                      // If it's player X's turn
      box.innerText = "X";                                        // Mark the box with X
      turnO = true;                                               // Switch to player O's turn
    }
    box.disabled = true;                                          // Disable the clicked box so it can't be clicked again
    count++;                                                      // Increment move counter

    let isWinner = checkWinner();                                 // Check if there's a winner after this move

    if (count === 9 && !isWinner) {                               // If all 9 boxes are filled and no winner, it's a draw
      gameDraw();                                                 // Call the draw game function
    }
  });
});

const gameDraw = () => {                                          // Function to handle a draw game
  msg.innerText = `Game was a Draw.`;                             // Set draw message text
  msgContainer.classList.remove("hide");                          // Show the message container
  disableBoxes();                                                 // Disable all boxes to prevent further moves
};

const disableBoxes = () => {                                      // Function to disable all boxes (used after game ends)
  for (let box of boxes) {                                        // Loop through each box
    box.disabled = true;                                          // Disable the box
  }
};

const enableBoxes = () => {                                       // Function to enable all boxes and clear content (used for new game)
  for (let box of boxes) {                                        // Loop through each box
    box.disabled = false;                                         // Enable the box
    box.innerText = "";                                           // Clear the box content
  }
};

const showWinner = (winner) => {                                  // Function to display the winner message
  msg.innerText = `Congratulations,  ${winner} is Winner `;         // Set winner message with player name
  msgContainer.classList.remove("hide");                          // Show the message container
  disableBoxes();                                                 // Disable all boxes to end the game
};

const checkWinner = () => {                                       // Function to check if there's a winner
  for (let pattern of winPatterns) {                              // Loop through each winning pattern
    let pos1Val = boxes[pattern[0]].innerText;                    // Get value of first position in pattern
    let pos2Val = boxes[pattern[1]].innerText;                    // Get value of second position in pattern
    let pos3Val = boxes[pattern[2]].innerText;                    // Get value of third position in pattern

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {        // Check if all three positions are filled (not empty)
      if (pos1Val === pos2Val && pos2Val === pos3Val) {           // Check if all three positions have the same value
        showWinner(pos1Val);                                      // Display the winner
        return true;                                              // Return true to indicate a winner was found
      }
    }
  }
};                                                                // Return undefined (falsy) if no winner found

newGameBtn.addEventListener("click", resetGame);                  // Attach resetGame function to new game button click
resetBtn.addEventListener("click", resetGame);                    // Attach resetGame function to reset button click