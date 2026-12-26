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
    { hint: "Suppose D1 is a shaded cell.\nNow the region with the number at E1 has two wrong numbers. So D1 is a white cell.",
      set: [[3,2]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the region with the number at A1 has two wrong numbers. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose D3 is a shaded cell.\nNow the region with the number at E1 has two wrong numbers. So D3 is a white cell.",
      set: [[15,2]] },
    // 5
    { hint: "Suppose B4 is a shaded cell.\nNow the region with the number at A3 has two wrong numbers. So B4 is a white cell.",
      set: [[19,2]] },
    // 6
    { hint: "Suppose E4 is a white cell.\nNow the region with the number at F3 has two wrong numbers. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 8
    { hint: "Suppose C4 is a white cell.\nNow the region with the number at F3 has two wrong numbers. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 9
    { hint: "Suppose C1 is a white cell.\nNow the region with the number at C2 has two wrong numbers. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 10
    { hint: "Suppose B6 is a white cell.\nNow the region with the number at A5 has no wrong number. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 11
    { hint: "Suppose D6 is a white cell.\nNow the region with the number at C5 has two wrong numbers. So D6 is a shaded cell.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
