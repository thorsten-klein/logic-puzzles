// Irasuto, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irasuto', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaXJhc3V0byIsImQiOnsiciI6NCwiYyI6NCwiZyI6Ii4sLiwuLGIxLC4sYjEsLix3MSxiMSxiMCwuLC4sdzAsYjIsLiwuIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nNow the 0 at B3 sees too many cells. So B1 is a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow the 1 at D1 can not see enough cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose C3 is a shaded cell.\nNow the 0 at B3 sees too many cells. So C3 is a white cell.",
      set: [[10,2]] },
    // 4
    { hint: "Suppose A2 is a white cell.\nNow the 1 at A3 can not see enough cells. So A2 is a shaded cell.",
      set: [[4,1]] },
    // 5
    { hint: "Suppose A1 is a shaded cell.\nNow the 1 at A3 sees too many cells. So A1 is a white cell.",
      set: [[0,2]] },
    // 6
    { hint: "Suppose C2 is a shaded cell.\nNow the 1 at B2 sees too many cells. So C2 is a white cell.",
      set: [[6,2]] },
    // 7
    { hint: "Suppose D3 is a white cell.\nNow the 1 at D2 sees too many cells. So D3 is a shaded cell.",
      set: [[11,1]] },
    // 8
    { hint: "Suppose C4 is a white cell.\nNow the 2 at B4 can not see enough cells. So C4 is a shaded cell.",
      set: [[14,1]] },
    // 9
    { hint: "Suppose D4 is a white cell.\nNow the 2 at B4 can not see enough cells. So D4 is a shaded cell.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
