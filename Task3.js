const boxes = document.querySelectorAll('.box');
const restartBtn = document.getElementById('restart-btn');

let currentPlayer = 'X';
let boardState = ['', '', '', '', '', '', '', '', ''];
let isGameActive = true;

const winningConditions = [ /* See linked source for full conditions */ ];

const handleUserClick = (e) => {
    const clickedBox = e.target;
    const clickedBoxIndex = Array.from(boxes).indexOf(clickedBox);

    if (boardState[clickedBoxIndex] !== '' || !isGameActive) {
        return;
    }

    boardState[clickedBoxIndex] = currentPlayer;
    clickedBox.textContent = currentPlayer;

    if (checkWin()) {
        alert('${currentPlayer} has won!');
        isGameActive = false;
        return;
    }

    if (boardState.every(cell => cell !== '')) {
        alert('It\'s a draw!');
        isGameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
};

const checkWin = () => { /* See linked source for full logic */ };

const restartGame = () => {
    boardState = ['', '', '', '', '', '', '', '', ''];
    isGameActive = true;
    currentPlayer = 'X';
    boxes.forEach(box => {
        box.textContent = '';
    });
};

boxes.forEach(box => box.addEventListener('click', handleUserClick));
restartBtn.addEventListener('click', restartGame);