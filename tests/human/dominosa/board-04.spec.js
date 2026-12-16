// Dominosa, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjYsImciOiIwMzY1MTMyMTA0NDA1NDAwMjI0NjIxMDQxMzU2NTM2MzYzNTUxMjMyNDU2MTU2MjA0MjQ2MzExMCJ9fQ',
  steps: [
    // 1
    { hint: "The 0-3 domino can only go here.",
      set: [[0,1]] },
    // 2
    { hint: "The 1-1 domino can only go here.",
      set: [[47,1]] },
    // 3
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[96,1]] },
    // 4
    { hint: "The 1-4 domino can only go here.",
      set: [[62,1]] },
    // 5
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[55,1]] },
    // 6
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[4,1]] },
    // 7
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[56,1]] },
    // 8
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[7,1]] },
    // 9
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[71,1]] },
    // 10
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[72,1]] },
    // 11
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[34,1]] },
    // 12
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[25,1]] },
    // 13
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[74,1]] },
    // 14
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[40,1]] },
    // 15
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[61,1]] },
    // 16
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[52,1]] },
    // 17
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[51,1]] },
    // 18
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[68,1]] },
    // 19
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[73,1]] },
    // 20
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[14,1]] },
    // 21
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[67,1]] },
    // 22
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[32,1]] },
    // 23
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[89,1]] },
    // 24
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[36,1]] },
    // 25
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[30,1]] },
    // 26
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[38,1]] },
    // 27
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[43,1]] },
    // 28
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
