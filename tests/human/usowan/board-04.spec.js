// Usowan, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usowan', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidXNvd2FuIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDEwMTAyMDMwMzA0MDEwMTAyMDMwMzA0MDUwNTA1MDMwMzA0MDUwNTA1MDYwNjA3MDcwODA4MDkwOTA5MGEwYTBhIiwibiI6IjE0Li4wMC4uMTAzNDEzMC4uMTAuLjIuMTAwMDEwMDMuMi4xMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 5
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 6
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 8
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 10
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 11
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
