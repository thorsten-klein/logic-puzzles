// Dominosa, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominosa', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5vc2EiLCJkIjp7Im4iOjcsImciOiI2NzUyMDMxMjI1MDQ1MjM3NjEyMDU1MDU3MTcyMjI0MDU2MTM3NzMwNDM3MzQ0NjE3MDY2NTQxMDczNTE0MzA2NDYzNDEyNjEifX0',
  steps: [
    // 1
    { hint: "The 1-5 domino can only go here.",
      set: [[52,1]] },
    // 2
    { hint: "The 1-1 domino can only go here.",
      set: [[89,1]] },
    // 3
    { hint: "The 4-4 domino can only go here.",
      set: [[108,1]] },
    // 4
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[90,1]] },
    // 5
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[107,1]] },
    // 6
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[121,1]] },
    // 7
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[12,1]] },
    // 8
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[60,1]] },
    // 9
    { hint: "The 4-7 domino can only go here.",
      set: [[100,1]] },
    // 10
    { hint: "The 2-7 domino can only go here.",
      set: [[92,1]] },
    // 11
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[82,1]] },
    // 12
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[72,1]] },
    // 13
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[71,1]] },
    // 14
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[124,1]] },
    // 15
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[84,1]] },
    // 16
    { hint: "This 2 has only one neighbour left to pair with.",
      set: [[3,1]] },
    // 17
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[5,1]] },
    // 18
    { hint: "This 7 has only one neighbour left to pair with.",
      set: [[79,1]] },
    // 19
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[74,1]] },
    // 20
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[64,1]] },
    // 21
    { hint: "This 7 has only one neighbour left to pair with.",
      set: [[1,1]] },
    // 22
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[10,1]] },
    // 23
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[19,1]] },
    // 24
    { hint: "This 5 has only one neighbour left to pair with.",
      set: [[87,1]] },
    // 25
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[97,1]] },
    // 26
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[34,1]] },
    // 27
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[27,1]] },
    // 28
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[36,1]] },
    // 29
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[45,1]] },
    // 30
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[43,1]] },
    // 31
    { hint: "This 7 has only one neighbour left to pair with.",
      set: [[111,1]] },
    // 32
    { hint: "This 6 has only one neighbour left to pair with.",
      set: [[110,1]] },
    // 33
    { hint: "This 1 has only one neighbour left to pair with.",
      set: [[118,1]] },
    // 34
    { hint: "This 3 has only one neighbour left to pair with.",
      set: [[125,1]] },
    // 35
    { hint: "This 0 has only one neighbour left to pair with.",
      set: [[126,1]] },
    // 36
    { hint: "This 4 has only one neighbour left to pair with.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
