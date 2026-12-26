// Usowan, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usowan', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidXNvd2FuIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAwMDEwMTAwMDAwMDAyMDIwMzAzMDQwMjAyMDMwMzA0MDIwMjAzMDMwNDA1MDUiLCJuIjoiLjAxMDMuLi4uMTAuMy4uLjQuMy4wLjQxMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D2 is a shaded cell.\nNow the region with the number at D1 has two wrong numbers. So D2 is a white cell.",
      set: [[8,2]] },
    // 2
    { hint: "Suppose A4 is a shaded cell.\nNow the region with the number at A3 has two wrong numbers. So A4 is a white cell.",
      set: [[15,2]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nNow the region with the number at A3 has two wrong numbers. So A2 is a white cell.",
      set: [[5,2]] },
    // 4
    { hint: "Suppose B3 is a shaded cell.\nNow the region with the number at A3 has two wrong numbers. So B3 is a white cell.",
      set: [[11,2]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nNow the region with the number at C3 has two wrong numbers. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 7
    { hint: "Suppose A1 is a white cell.\nNow the region with the number at B1 has no wrong number. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow the region with the number at C3 has two wrong numbers. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nNow the region with the number at E2 has two wrong numbers. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 11
    { hint: "Suppose E4 is a white cell.\nNow the region with the number at E2 has two wrong numbers. So E4 is a shaded cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
