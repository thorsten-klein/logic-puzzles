// Dominosa, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjQsImciOiIyMzA0NDMwNDEzMTQwMjMwMTIzNDMxMjIxMDQxMDIifX0',
  steps: [
    // 1
    { hint: "The 0-0 domino can only go here.",
      set: [[31,1]] },
    // 2
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[0,1]] },
    // 3
    { hint: "The 3-3 domino can only go here.",
      set: [[39,1]] },
    // 4
    { hint: "The 0-3 domino can only go here.",
      set: [[34,1]] },
    // 5
    { hint: "The 1-3 domino can only go here.",
      set: [[43,1]] },
    // 6
    { hint: "The 4-4 domino can only go here.",
      set: [[3,1]] },
    // 7
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[27,1]] },
    // 8
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[30,1]] },
    // 9
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[32,1]] },
    // 10
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[35,1]] },
    // 11
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[42,1]] },
    // 12
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[44,1]] },
    // 13
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[18,1]] },
    // 14
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[22,1]] },
    // 15
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
