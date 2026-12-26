// Irasuto, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irasuto', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaXJhc3V0byIsImQiOnsiciI6NiwiYyI6NiwiZyI6IncxLC4sLix3MiwuLC4sYjEsLiwuLC4sLiwuLC4sLiwuLC4sLixiNywuLGIyLC4sLiwuLC4sdzAsLix3MixiMiwuLC4sLiwuLC4sLixiMywuIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nNow the 1 at A1 can not see enough cells. So B1 is a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose C1 is a white cell.\nNow the 1 at A1 sees too many cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 3
    { hint: "Suppose D3 is a white cell.\nNow the 7 at F3 can not see enough cells. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 4
    { hint: "Suppose E1 is a shaded cell.\nNow the 2 at D1 can not see enough cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 5
    { hint: "Suppose E3 is a white cell.\nNow the 7 at F3 can not see enough cells. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 6
    { hint: "Suppose A4 is a white cell.\nNow the 0 at A5 sees too many cells. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 7
    { hint: "Suppose A3 is a shaded cell.\nNow the 1 at A2 sees too many cells. So A3 is a white cell.",
      set: [[12,2]] },
    // 8
    { hint: "Suppose B2 is a white cell.\nNow the 1 at A2 can not see enough cells. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 9
    { hint: "Suppose C2 is a shaded cell.\nNow the 1 at A2 sees too many cells. So C2 is a white cell.",
      set: [[8,2]] },
    // 10
    { hint: "Suppose B3 is a shaded cell.\nNow the 2 at B4 sees too many cells. So B3 is a white cell.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose F2 is a white cell.\nNow the 7 at F3 can not see enough cells. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 12
    { hint: "Suppose F4 is a white cell.\nNow the 7 at F3 can not see enough cells. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nNow the 0 at A5 sees too many cells. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose C4 is a shaded cell.\nNow the 2 at B4 sees too many cells. So C4 is a white cell.",
      set: [[20,2]] },
    // 15
    { hint: "Suppose C3 is a white cell.\nNow the 2 at C5 sees too many cells. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 16
    { hint: "Suppose F5 is a white cell.\nNow the 7 at F3 can not see enough cells. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 17
    { hint: "Suppose A6 is a white cell.\nNow the 0 at A5 sees too many cells. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 18
    { hint: "Suppose B6 is a shaded cell.\nNow the 2 at B4 sees too many cells. So B6 is a white cell.",
      set: [[31,2]] },
    // 19
    { hint: "Suppose C6 is a shaded cell.\nNow the 2 at C5 can not see enough cells. So C6 is a white cell.",
      set: [[32,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the 3 at E6 can not see enough cells. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose D4 is a shaded cell.\nNow the 2 at D5 sees too many cells. So D4 is a white cell.",
      set: [[21,2]] },
    // 22
    { hint: "Suppose D6 is a shaded cell.\nNow the 2 at D5 sees too many cells. So D6 is a white cell.",
      set: [[33,2]] },
    // 23
    { hint: "Suppose E4 is a white cell.\nNow the 3 at E6 can not see enough cells. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 24
    { hint: "Suppose E2 is a shaded cell.\nNow the 3 at E6 sees too many cells. So E2 is a white cell.",
      set: [[10,2]] },
    // 25
    { hint: "Suppose F6 is a shaded cell.\nNow the 3 at E6 sees too many cells. So F6 is a white cell.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose F1 is a white cell.\nNow the 7 at F3 can not see enough cells. So F1 is a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
