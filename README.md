# Tic-Tac-Toe

A browser game for two people or against a computer that never loses. Vanilla HTML, CSS and JavaScript, with no dependencies and no build step.

![A finished round, with the winning line outlined and the score below](docs/screenshot.jpg)

## Features

- Play against the computer or a friend on the same screen
- Score across rounds; X and O take turns starting
- Playable with the keyboard: Tab to the board, arrows to move, Enter to play
- Announces turns and results to screen readers, and respects the reduced-motion setting
- English or Portuguese, following the browser

## Run it

Clone the repository and open `index.html` in a browser.

```bash
git clone https://github.com/Woschbrayan/javascript-tic-tac-toe.git
```

## How it works

- `game.js`: the rules and the computer player, with no page code
- `script.js`: the page state, events and texts
- `game.test.js`: tests for the rules

The computer uses minimax: it plays every possible continuation and keeps the move with the best guaranteed result, preferring quicker wins. With at most nine moves there is no need for pruning or caching.

## Tests

With Node.js 22 or newer:

```bash
node --test
```

One of the tests plays the computer against every possible sequence of opponent moves and checks that it never loses.

## Limitations

- The computer has a single difficulty level.
- The score is lost when the page closes.

**Author:** [Brayan Wosch](https://github.com/Woschbrayan)
