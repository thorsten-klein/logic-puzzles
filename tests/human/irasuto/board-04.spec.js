// Irasuto, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irasuto', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJhc3V0byIsImQiOnsiciI6NywiYyI6NywiZyI6ImIwLHcyLHcyLC4sLixiMCwuLC4sLiwuLC4sLix3MywuLC4sdzIsLix3MiwuLHcwLC4sdzQsLiwuLGIxLGI1LC4sYjIsLixiMSwuLC4sLiwuLHczLC4sYjEsLiwuLC4sYjIsLiwuLHczLC4sLiwuLHcxLC4ifX0',
  steps: [
    // 1
    { hint: "Suppose E1 is a shaded cell.\nNow the 0 at F1 sees too many cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose G1 is a shaded cell.\nNow the 0 at F1 sees too many cells. So G1 is a white cell.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nNow the 0 at A1 sees too many cells. So A2 is a white cell.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose E3 is a white cell.\nNow the 0 at F3 sees too many cells. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 5
    { hint: "Suppose G3 is a white cell.\nNow the 0 at F3 sees too many cells. So G3 is a shaded cell.",
      set: [[20,1]] },
    // 6
    { hint: "Suppose F4 is a white cell.\nNow the 0 at F3 sees too many cells. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 7
    { hint: "Suppose D2 is a shaded cell.\nNow the 3 at F2 can not see enough cells. So D2 is a white cell.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose E2 is a shaded cell.\nNow the 3 at F2 can not see enough cells. So E2 is a white cell.",
      set: [[11,2]] },
    // 9
    { hint: "Suppose G2 is a shaded cell.\nNow the 2 at G4 sees too many cells. So G2 is a white cell.",
      set: [[13,2]] },
    // 10
    { hint: "Suppose C2 is a white cell.\nNow the 3 at F2 sees too many cells. So C2 is a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose D1 is a shaded cell.\nNow the 2 at C1 can not see enough cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nNow the 2 at B1 sees too many cells. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 13
    { hint: "Suppose C3 is a white cell.\nNow the 2 at D3 sees too many cells. So C3 is a shaded cell.",
      set: [[16,1]] },
    // 14
    { hint: "Suppose A3 is a shaded cell.\nNow the 2 at B3 can not see enough cells. So A3 is a white cell.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose B4 is a shaded cell.\nNow the 2 at B3 can not see enough cells. So B4 is a white cell.",
      set: [[22,2]] },
    // 16
    { hint: "Suppose C4 is a shaded cell.\nNow the 1 at D4 sees too many cells. So C4 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose A5 is a white cell.\nNow the 4 at A4 sees too many cells. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 18
    { hint: "Suppose C5 is a shaded cell.\nNow the 1 at B5 sees too many cells. So C5 is a white cell.",
      set: [[30,2]] },
    // 19
    { hint: "Suppose D5 is a shaded cell.\nNow the 1 at D4 sees too many cells. So D5 is a white cell.",
      set: [[31,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the 5 at E4 can not see enough cells. So E5 is a shaded cell.",
      set: [[32,1]] },
    // 21
    { hint: "Suppose F5 is a shaded cell.\nNow the 3 at G5 can not see enough cells. So F5 is a white cell.",
      set: [[33,2]] },
    // 22
    { hint: "Suppose E6 is a white cell.\nNow the 5 at E4 can not see enough cells. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 23
    { hint: "Suppose G6 is a shaded cell.\nNow the 3 at G5 can not see enough cells. So G6 is a white cell.",
      set: [[41,2]] },
    // 24
    { hint: "Suppose D6 is a white cell.\nNow the 2 at F6 can not see enough cells. So D6 is a shaded cell.",
      set: [[38,1]] },
    // 25
    { hint: "Suppose C6 is a shaded cell.\nNow the 1 at B6 sees too many cells. So C6 is a white cell.",
      set: [[37,2]] },
    // 26
    { hint: "Suppose A6 is a white cell.\nNow the 1 at B6 can not see enough cells. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 27
    { hint: "Suppose C7 is a shaded cell.\nNow the 3 at B7 can not see enough cells. So C7 is a white cell.",
      set: [[44,2]] },
    // 28
    { hint: "Suppose D7 is a shaded cell.\nNow the 3 at B7 can not see enough cells. So D7 is a white cell.",
      set: [[45,2]] },
    // 29
    { hint: "Suppose E7 is a white cell.\nNow the 5 at E4 can not see enough cells. So E7 is a shaded cell.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
