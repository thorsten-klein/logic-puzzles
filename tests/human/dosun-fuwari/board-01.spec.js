// Dosun-Fuwari, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo0LCJnIjoiLi4uLjAwMDAwMy4uMDAwMjAzMDMwMDAyMDMwMTAxLi4ifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is empty.",
      set: [[2,1]] },
    // 2
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[3,2]] },
    // 3
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[9,2]] },
    // 4
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[13,2]] },
    // 5
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[14,3]] },
    // 6
    { hint: "No simple step is left. This cell is empty.",
      set: [[4,1]] },
    // 7
    { hint: "No simple step is left. This cell is empty.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[10,3]] },
    // 9
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[7,2]] },
    // 10
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[11,3]] },
    // 11
    { hint: "No simple step is left. This cell is empty.",
      set: [[8,1]] },
    // 12
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[12,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
