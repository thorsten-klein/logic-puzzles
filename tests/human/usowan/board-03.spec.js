// Usowan, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usowan', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidXNvd2FuIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAxMDEwMjAzMDMwMTAxMDIwMzAzMDEwMTA0MDMwMzA1MDUwNDA2MDYwNTA1MDQiLCJuIjoiMjEuMjA0Li4uMS4xLjE0Li4xMS4xMy4zMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D2 is a shaded cell.\nNow the region with the number at E1 has no wrong number. So D2 is a white cell.",
      set: [[8,2]] },
    // 2
    { hint: "Suppose C3 is a white cell.\nNow the region with the number at D1 has two wrong numbers. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose B2 is a shaded cell.\nNow the region with the number at A2 has two wrong numbers. So B2 is a white cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose C1 is a white cell.\nNow the region with the number at A1 has two wrong numbers. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nNow the region with the number at A2 has two wrong numbers. So A3 is a white cell.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose A4 is a white cell.\nNow the region with the number at A5 has two wrong numbers. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 9
    { hint: "Suppose E4 is a white cell.\nNow the region with the number at E3 has two wrong numbers. So E4 is a shaded cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
