// Dosun-Fuwari, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo1LCJnIjoiMDMwMzAzMDMuLjAzMDEwMTA0MDIuLjAxMDQwNDAyLi4wMS4uMDQuLjA1MDUwMDAwLi4ifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is empty.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. This cell is empty.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[2,2]] },
    // 4
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[7,2]] },
    // 5
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[12,2]] },
    // 6
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[20,2]] },
    // 7
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[21,3]] },
    // 8
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[22,2]] },
    // 9
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[23,3]] },
    // 10
    { hint: "No simple step is left. This cell is empty.",
      set: [[3,1]] },
    // 11
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[5,3]] },
    // 12
    { hint: "No simple step is left. This cell is empty.",
      set: [[6,1]] },
    // 13
    { hint: "No simple step is left. This cell is empty.",
      set: [[8,1]] },
    // 14
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[9,2]] },
    // 15
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[14,3]] },
    // 16
    { hint: "No simple step is left. This cell is empty.",
      set: [[11,1]] },
    // 17
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[16,3]] },
    // 18
    { hint: "No simple step is left. This cell is empty.",
      set: [[13,1]] },
    // 19
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[18,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
