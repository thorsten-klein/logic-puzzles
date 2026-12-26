// Irasuto, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irasuto', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaXJhc3V0byIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4sLiwuLC4sYjQsLixiNCwuLC4sLiwuLC4sLixiMSwuLC4sLiwuLC4sdzMsYjUsLiwuLC4sYjEifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nNow the 4 at E1 can not see enough cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nNow the 4 at E1 can not see enough cells. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose D2 is a shaded cell.\nNow the 1 at D3 sees too many cells. So D2 is a white cell.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose A3 is a white cell.\nNow the 5 at A5 can not see enough cells. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 5
    { hint: "Suppose B3 is a white cell.\nNow the 4 at B2 can not see enough cells. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Suppose C3 is a shaded cell.\nNow the 1 at D3 sees too many cells. So C3 is a white cell.",
      set: [[12,2]] },
    // 7
    { hint: "Suppose A4 is a white cell.\nNow the 5 at A5 can not see enough cells. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 8
    { hint: "Suppose D4 is a shaded cell.\nNow the 3 at E4 can not see enough cells. So D4 is a white cell.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose E3 is a white cell.\nNow the 1 at D3 can not see enough cells. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nNow the 3 at E4 can not see enough cells. So B4 is a white cell.",
      set: [[16,2]] },
    // 11
    { hint: "Suppose B1 is a white cell.\nNow the 4 at B2 can not see enough cells. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 12
    { hint: "Suppose A2 is a white cell.\nNow the 4 at B2 can not see enough cells. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 13
    { hint: "Suppose C2 is a white cell.\nNow the 4 at B2 can not see enough cells. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 14
    { hint: "Suppose E2 is a shaded cell.\nNow the 4 at E1 sees too many cells. So E2 is a white cell.",
      set: [[9,2]] },
    // 15
    { hint: "Suppose A1 is a white cell.\nNow the 4 at E1 can not see enough cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 16
    { hint: "Suppose C4 is a shaded cell.\nNow the 3 at E4 can not see enough cells. So C4 is a white cell.",
      set: [[17,2]] },
    // 17
    { hint: "Suppose B5 is a white cell.\nNow the 5 at A5 can not see enough cells. So B5 is a shaded cell.",
      set: [[21,1]] },
    // 18
    { hint: "Suppose C5 is a shaded cell.\nNow the 5 at A5 sees too many cells. So C5 is a white cell.",
      set: [[22,2]] },
    // 19
    { hint: "Suppose D5 is a white cell.\nNow the 1 at E5 can not see enough cells. So D5 is a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
