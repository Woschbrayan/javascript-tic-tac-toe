const TEXT = {
  en: {
    title: 'Tic-tac-toe', mode: 'Play against', computer: 'Computer', friend: 'A friend', restart: 'New round', reset: 'Clear score', draws: 'Draws', board: 'Board',
    turn: (p) => `${p}'s turn`, thinking: 'The computer is thinking', won: (p) => `${p} won`, draw: 'Draw', cell: (n, mark) => `Cell ${n}, ${mark ?? 'empty'}`,
  },
  pt: {
    title: 'Jogo da velha', mode: 'Jogar contra', computer: 'Computador', friend: 'Outra pessoa', restart: 'Nova rodada', reset: 'Zerar placar', draws: 'Empates', board: 'Tabuleiro',
    turn: (p) => `Vez de ${p}`, thinking: 'O computador está pensando', won: (p) => `${p} venceu`, draw: 'Deu velha', cell: (n, mark) => `Casa ${n}, ${mark ?? 'vazia'}`,
  },
};
const language = navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
const text = TEXT[language];
const COMPUTER = 'O';
const COMPUTER_DELAY = 400;

const $ = (selector) => document.querySelector(selector);
const cells = [...document.querySelectorAll('.cell')];
const mode = $('#mode');

let board;
let turn;
let starter = 'X';
let timer;
let score = { X: 0, O: 0, draw: 0 };

const computerTurn = () => mode.value === 'computer' && turn === COMPUTER;

function render() {
  const { winner, line, over } = Game.result(board);
  cells.forEach((cell, index) => {
    const mark = board[index];
    cell.textContent = mark ?? '';
    cell.dataset.mark = mark ?? '';
    cell.classList.toggle('winning', line.includes(index));
    cell.setAttribute('aria-label', text.cell(index + 1, mark));
    // aria-disabled keeps the cell focusable, so the keyboard does not lose its place.
    cell.setAttribute('aria-disabled', String(Boolean(mark) || over || computerTurn()));
  });
  $('#status').textContent = winner ? text.won(winner) : over ? text.draw : computerTurn() ? text.thinking : text.turn(turn);
  $('#score-x').textContent = score.X;
  $('#score-o').textContent = score.O;
  $('#score-draw').textContent = score.draw;
}

function mark(cell) {
  board = Game.play(board, cell, turn);
  const { winner, over } = Game.result(board);
  if (over) {
    score[winner ?? 'draw'] += 1;
    if (winner) celebrate();
  } else {
    turn = Game.other(turn);
  }
  render();
  if (!over) playComputer();
}

function playComputer() {
  if (computerTurn()) timer = setTimeout(() => mark(Game.bestMove(board, COMPUTER)), COMPUTER_DELAY);
}

function startRound() {
  clearTimeout(timer);
  board = Game.emptyBoard();
  turn = starter;
  starter = Game.other(starter); // Who starts alternates.
  render();
  playComputer();
}

function startMatch() {
  score = { X: 0, O: 0, draw: 0 };
  starter = 'X';
  startRound();
}

function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = `hsl(${Math.random() * 360} 85% 55%)`;
    piece.style.animationDuration = `${Math.random() * 1.5 + 1.5}s`;
    piece.addEventListener('animationend', () => piece.remove());
    document.body.append(piece);
  }
}

$('.board').addEventListener('click', ({ target }) => {
  const index = cells.indexOf(target);
  if (index >= 0 && target.getAttribute('aria-disabled') === 'false') mark(index);
});

$('.board').addEventListener('keydown', (event) => {
  const index = cells.indexOf(event.target);
  const [row, column] = [Math.floor(index / 3), index % 3];
  const next = {
    ArrowUp: [row - 1, column], ArrowDown: [row + 1, column], ArrowLeft: [row, column - 1], ArrowRight: [row, column + 1],
  }[event.key];
  if (index < 0 || !next) return;
  event.preventDefault();
  if (next.every((position) => position >= 0 && position < 3)) cells[next[0] * 3 + next[1]].focus();
});

$('#restart').addEventListener('click', startRound);
$('#reset').addEventListener('click', startMatch);
mode.addEventListener('change', startMatch);

document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
document.title = text.title;
document.querySelectorAll('[data-text]').forEach((element) => {
  element.textContent = text[element.dataset.text];
});
$('.board').setAttribute('aria-label', text.board);
startMatch();
