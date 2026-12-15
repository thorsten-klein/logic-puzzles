// Ichimaga, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjcsImMiOjcsImkiOiIyOS4zLDMxLjMsMzQuLTEsMjAuLTEsMTcuMSw0OC4xLDIxLjEsMS4xLDIzLjEsMy4xIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[25,1],[26,1]] },
    // 2
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[24,1],[63,1]] },
    // 3
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[43,1],[50,1],[57,1],[64,1]] },
    // 4
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[27,1],[28,1],[29,1]] },
    // 5
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[20,1],[66,1]] },
    // 6
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[62,1],[69,1]] },
    // 7
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[76,1],[83,1]] },
    // 8
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[15,1],[16,1],[17,1]] },
    // 9
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[3,1],[4,1],[5,1],[48,1],[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
