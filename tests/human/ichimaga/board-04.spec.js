// Ichimaga, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjcsImMiOjcsImkiOiIxNy40LDE0LjEsMy4tMSwzMS4tMSwwLi0xLDM0LjIsMjAuMSw0OC4xLDYuLTEsNDUuLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[12,1],[13,1],[14,1]] },
    // 2
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[45,1],[52,1]] },
    // 3
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[59,1],[66,1]] },
    // 4
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[15,1],[16,1],[17,1]] },
    // 5
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[0,1],[1,1],[2,1]] },
    // 6
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[3,1],[4,1],[5,1]] },
    // 7
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[27,1],[28,1],[29,1]] },
    // 8
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[73,1],[80,1]] },
    // 9
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[76,1],[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
