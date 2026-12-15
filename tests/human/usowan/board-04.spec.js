// Usowan, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usowan', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidXNvd2FuIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDEwMjAyMDMwMzAzMDEwNDA0MDMwMzAzMDUwNDA0MDYwNjA2MDUwNDA0MDcwODA4MDgwOTBhMDcwODA4MDgwOTBhIiwibiI6IjEzMDAxMi4uLjQuMzAwLjMuMTMyLjIuLjEuMC4xMDEuLjExMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 5
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 7
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 10
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 12
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
