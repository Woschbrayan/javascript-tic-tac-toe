// The rules, with no page code, so Node can test them.
// A classic script instead of a module keeps index.html playable straight from the disk.
const Game = (() => {
  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  const emptyBoard = () => Array(9).fill(null);
  const other = (player) => (player === 'X' ? 'O' : 'X');
  const freeCells = (board) => board.flatMap((mark, cell) => (mark ? [] : [cell]));
  const play = (board, cell, player) => board.with(cell, player);

  /** @returns {{ winner: 'X' | 'O' | null, line: number[], over: boolean }} */
  function result(board) {
    const line = LINES.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
    return { winner: line ? board[line[0]] : null, line: line ?? [], over: Boolean(line) || !board.includes(null) };
  }

  /** Minimax: how good the position is for `player`. Quicker wins and later losses score higher. */
  function score(board, player, turn) {
    const { winner, over } = result(board);
    const left = freeCells(board);
    if (winner) return (winner === player ? 1 : -1) * (left.length + 1);
    if (over) return 0;
    const scores = left.map((cell) => score(play(board, cell, turn), player, other(turn)));
    return turn === player ? Math.max(...scores) : Math.min(...scores);
  }

  /** The best cell for `player`; equal cells are chosen at random, so games differ. */
  function bestMove(board, player, random = Math.random) {
    const rated = freeCells(board).map((cell) => ({ cell, value: score(play(board, cell, player), player, other(player)) }));
    const best = Math.max(...rated.map(({ value }) => value));
    const options = rated.filter(({ value }) => value === best);
    return options[Math.floor(random() * options.length)].cell;
  }

  return { emptyBoard, other, freeCells, play, result, bestMove };
})();

if (typeof module !== 'undefined') module.exports = Game;
