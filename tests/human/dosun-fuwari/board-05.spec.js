// Dosun-Fuwari, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo2LCJnIjoiMDcwNy4uMDEwNi4uMDUwNS4uMDEwNjA2MDUwNDA0MDEwMS4uMDUuLjA0Li4wMjAwMDMwMzA0MDIwMjAwMDMuLjA0Li4wMjAwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[7,3]] },
    // 4
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[13,3]] },
    // 5
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[3,2]] },
    // 6
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[27,2]] },
    // 7
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[4,2]] },
    // 8
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[6,2]] },
    // 9
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[12,1]] },
    // 10
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[18,1]] },
    // 11
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[25,2]] },
    // 12
    { hint: "No simple step is left. This cell is empty.",
      set: [[9,1]] },
    // 13
    { hint: "No simple step is left. This cell is empty.",
      set: [[10,1]] },
    // 14
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[11,3]] },
    // 15
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[14,2]] },
    // 16
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[20,1]] },
    // 17
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[26,1]] },
    // 18
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[32,1]] },
    // 19
    { hint: "No simple step is left. This cell is an iron ball.",
      set: [[15,3]] },
    // 20
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[16,1]] },
    // 21
    { hint: "No simple step is left. This cell is empty.",
      set: [[22,1]] },
    // 22
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[23,2]] },
    // 23
    { hint: "No simple step is left. This cell is empty.",
      set: [[24,1]] },
    // 24
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[30,3]] },
    // 25
    { hint: "No simple step is left. This cell is empty.",
      set: [[28,1]] },
    // 26
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[34,3]] },
    // 27
    { hint: "No simple step is left. This cell is empty.",
      set: [[29,1]] },
    // 28
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
