// Dosun-Fuwari, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo2LCJnIjoiMDQwNDA0MDQwNjA2MDQuLjAxMDIwMjA2MDAwMDAxMDEuLjA2MDAwMDAxLi4wODA4MDAwNy4uMDMwMzA4Li4wNzA3MDcwNTA1In19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is empty.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. This cell is an iron ball.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[6,1]] },
    // 4
    { hint: "No simple step is left. This cell is empty.",
      set: [[2,1]] },
    // 5
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[3,2]] },
    // 6
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[9,2]] },
    // 7
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[10,3]] },
    // 8
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[15,2]] },
    // 9
    { hint: "No simple step is left. This cell is an iron ball.",
      set: [[4,3]] },
    // 10
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[5,2]] },
    // 11
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[11,1]] },
    // 12
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[17,1]] },
    // 13
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[22,2]] },
    // 14
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[27,3]] },
    // 15
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[28,2]] },
    // 16
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[33,3]] },
    // 17
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[34,2]] },
    // 18
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[35,3]] },
    // 19
    { hint: "No simple step is left. This cell is empty.",
      set: [[8,1]] },
    // 20
    { hint: "No simple step is left. This cell is empty.",
      set: [[12,1]] },
    // 21
    { hint: "No simple step is left. This cell is a balloon.",
      set: [[13,2]] },
    // 22
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[19,1]] },
    // 23
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[25,1]] },
    // 24
    { hint: "This cell must be empty: balloons float up, iron balls sink, and each room has one of each.",
      set: [[31,1]] },
    // 25
    { hint: "This cell must be a balloon: balloons float up, iron balls sink, and each room has one of each.",
      set: [[32,2]] },
    // 26
    { hint: "No simple step is left. This cell is empty.",
      set: [[14,1]] },
    // 27
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[20,3]] },
    // 28
    { hint: "No simple step is left. This cell is empty.",
      set: [[18,1]] },
    // 29
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[24,3]] },
    // 30
    { hint: "No simple step is left. This cell is empty.",
      set: [[23,1]] },
    // 31
    { hint: "This cell must be an iron ball: balloons float up, iron balls sink, and each room has one of each.",
      set: [[29,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
