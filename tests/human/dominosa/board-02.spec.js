// Dominosa, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjQsImciOiIzMTQ0NDIyMzMxMzA0MDQwNDAyMjIxMDEzMzExMDIifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one domino.",
      set: [[1,1]] },
    // 2
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[25,1]] },
    // 3
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[3,1]] },
    // 4
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[30,1]] },
    // 5
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[20,1]] },
    // 6
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[32,1]] },
    // 7
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[37,1]] },
    // 8
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[16,1]] },
    // 9
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[22,1]] },
    // 10
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[47,1]] },
    // 11
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[40,1]] },
    // 12
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[33,1]] },
    // 13
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[8,1]] },
    // 14
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[14,1]] },
    // 15
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
