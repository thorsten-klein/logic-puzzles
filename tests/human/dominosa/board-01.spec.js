// Dominosa, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjMsImciOiIwMTIxMTIzMzIxMjAyMzMwMzAwMSJ9fQ',
  steps: [
    // 1
    { hint: "The 0-0 domino can only go here.",
      set: [[14,1]] },
    // 2
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[30,1]] },
    // 3
    { hint: "The 0-1 domino can only go here.",
      set: [[0,1]] },
    // 4
    { hint: "The 2-2 domino can only go here.",
      set: [[21,1]] },
    // 5
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[12,1]] },
    // 6
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[5,1]] },
    // 7
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[2,1]] },
    // 8
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[20,1]] },
    // 9
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[24,1]] },
    // 10
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
