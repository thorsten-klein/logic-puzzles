// Dominosa, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjUsImciOiIyNDQ1NTExMjMxNTU0MzI1MzExNTMwMjQwNDAwMDMwNDIxMTIwMzQyMzUifX0',
  steps: [
    // 1
    { hint: "The 0-5 domino can only go here.",
      set: [[55,1]] },
    // 2
    { hint: "The 0-0 domino can only go here.",
      set: [[57,1]] },
    // 3
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[30,1]] },
    // 4
    { hint: "The 1-2 domino can only go here.",
      set: [[28,1]] },
    // 5
    { hint: "The 3-3 domino can only go here.",
      set: [[49,1]] },
    // 6
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[5,1]] },
    // 7
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[10,1]] },
    // 8
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[3,1]] },
    // 9
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[54,1]] },
    // 10
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[1,1]] },
    // 11
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[36,1]] },
    // 12
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[12,1]] },
    // 13
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[7,1]] },
    // 14
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[46,1]] },
    // 15
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[52,1]] },
    // 16
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[58,1]] },
    // 17
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[60,1]] },
    // 18
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[63,1]] },
    // 19
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[66,1]] },
    // 20
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[33,1]] },
    // 21
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
