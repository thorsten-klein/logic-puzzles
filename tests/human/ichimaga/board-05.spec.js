// Ichimaga, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjgsImMiOjgsImkiOiIxOC4xLDQwLi0xLDI0LjIsNTEuLTEsMjEuNCw1My4yLDM3LjEsMi4xLDYzLi0xLDAuLTEsMjMuMSwzOS4tMSw2MC4xIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[35,1],[36,1],[74,1],[82,1],[90,1]] },
    // 2
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[80,1],[88,1]] },
    // 3
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[42,1],[43,1],[44,1],[96,1]] },
    // 4
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[56,1],[64,1],[72,1]] },
    // 5
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[17,1],[18,1],[75,1],[83,1],[91,1],[99,1]] },
    // 6
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[45,1],[46,1]] },
    // 7
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[52,1],[107,1]] },
    // 8
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[77,1],[85,1]] },
    // 9
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[2,1],[3,1],[4,1],[61,1],[69,1]] },
    // 10
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[19,1],[20,1]] },
    // 11
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[54,1],[55,1],[109,1]] },
    // 12
    { hint: "No simple step is left. This line from circle to circle belongs to the answer.",
      set: [[95,1],[103,1],[111,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
