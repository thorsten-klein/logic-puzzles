// Dosun-Fuwari, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo1LCJnIjoiMDUwNTAyLi4wMTAyMDIwMjAxMDEwMDAwMDIwNDAxMDMwMzAzMDQwMS4uMDMuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is an iron ball.",
      set: [[0,3]] },
    // 2
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[1,2]] },
    // 3
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[5,3]] },
    // 5
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[6,2]] },
    // 6
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[7,1]] },
    // 7
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[10,3]] },
    // 8
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[11,2]] },
    // 9
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[12,1]] },
    // 10
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[15,3]] },
    // 11
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[17,1]] },
    // 12
    { hint: "No simple step is left. This cell is empty.",
      set: [[4,1]] },
    // 13
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[8,2]] },
    // 14
    { hint: "No simple step is left. This cell is empty.",
      set: [[9,1]] },
    // 15
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[13,2]] },
    // 16
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[18,3]] },
    // 17
    { hint: "No simple step is left. This cell is empty.",
      set: [[14,1]] },
    // 18
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[19,3]] },
    // 19
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[16,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
