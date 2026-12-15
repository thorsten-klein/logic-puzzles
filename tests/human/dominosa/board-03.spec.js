// Dominosa, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjUsImciOiI0MjM0MDExMTMyMzAyMDMzMDE0NDQ1MjQxNTAwMjIwNDUzMjMxNTU1MTUifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one domino.",
      set: [[1,1]] },
    // 2
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[36,1]] },
    // 3
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[44,1]] },
    // 4
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[45,1]] },
    // 5
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[50,1]] },
    // 6
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[24,1]] },
    // 7
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[19,1]] },
    // 8
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[41,1]] },
    // 9
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[42,1]] },
    // 10
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[70,1]] },
    // 11
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[30,1]] },
    // 12
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[53,1]] },
    // 13
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[62,1]] },
    // 14
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[39,1]] },
    // 15
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[40,1]] },
    // 16
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[56,1]] },
    // 17
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[16,1]] },
    // 18
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[61,1]] },
    // 19
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[66,1]] },
    // 20
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[67,1]] },
    // 21
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
