const assert = require('node:assert/strict');
const { test } = require('node:test');

const Game = require('./game.js');

const board = (marks) => [...marks].map((mark) => (mark === '.' ? null : mark));

test('finds a winner in every line', () => {
  for (const marks of ['XXX......', '...XXX...', '......XXX', 'X..X..X..', '.X..X..X.', '..X..X..X', 'X...X...X', '..X.X.X..']) {
    const { winner, line, over } = Game.result(board(marks));
    assert.deepEqual([winner, over, line.every((cell) => marks[cell] === 'X')], ['X', true, true], marks);
  }
});

test('tells a draw from an unfinished game and from a win on the last move', () => {
  assert.deepEqual(Game.result(board('XOXXOOOXX')), { winner: null, line: [], over: true });
  assert.equal(Game.result(board('XOXXOO.XX')).over, false);
  assert.equal(Game.result(board('XOXOXOOXX')).winner, 'X');
});

test('playing does not change the previous board', () => {
  const before = Game.emptyBoard();
  assert.equal(Game.play(before, 4, 'X')[4], 'X');
  assert.equal(before[4], null);
});

test('the computer wins at once, or blocks', () => {
  assert.equal(Game.bestMove(board('OO.XX....'), 'O'), 2);
  assert.equal(Game.bestMove(board('XX..O....'), 'O'), 2);
});

test('the computer never loses, whatever the opponent plays', () => {
  const outcomes = { O: 0, draw: 0 };
  const explore = (current, turn) => {
    const { winner, over } = Game.result(current);
    if (over) {
      assert.notEqual(winner, 'X', current.join());
      outcomes[winner ?? 'draw'] += 1;
      return;
    }
    const moves = turn === 'O' ? [Game.bestMove(current, 'O')] : Game.freeCells(current);
    moves.forEach((cell) => explore(Game.play(current, cell, turn), Game.other(turn)));
  };
  explore(Game.emptyBoard(), 'X');
  explore(Game.emptyBoard(), 'O');
  assert.ok(outcomes.O > 0 && outcomes.draw > 0);
});
