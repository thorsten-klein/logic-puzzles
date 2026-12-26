// Irasuto, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irasuto', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaXJhc3V0byIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4sYjUsLiwuLC4sLiwuLHcwLC4sLiwuLC4sYjYsYjYsLiwuLGIzLC4sYjMsLiwuLHc2LC4sdzAsdzAsYjMsLix3NSwuLC4sLiwuLGIxLC4sLiwuLHc0LC4sYjAsLiwuLHcyLC4sLiwuLC4sLiwuLC4sLix3MywuLC4sLiwuLHcwLHcxLC4sLiwuLHcwLC4sLixiMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nNow the 5 at B1 can not see enough cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose G1 is a white cell.\nNow the 0 at H1 sees too many cells. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nNow the 6 at F2 can not see enough cells. So B2 is a shaded cell.",
      set: [[9,1]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nNow the 6 at F2 can not see enough cells. So C2 is a shaded cell.",
      set: [[10,1]] },
    // 5
    { hint: "Suppose D2 is a white cell.\nNow the 6 at E2 can not see enough cells. So D2 is a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Suppose G2 is a white cell.\nNow the 6 at F2 can not see enough cells. So G2 is a shaded cell.",
      set: [[14,1]] },
    // 7
    { hint: "Suppose H2 is a white cell.\nNow the 0 at H1 sees too many cells. So H2 is a shaded cell.",
      set: [[15,1]] },
    // 8
    { hint: "Suppose B3 is a white cell.\nNow the 3 at A3 can not see enough cells. So B3 is a shaded cell.",
      set: [[17,1]] },
    // 9
    { hint: "Suppose D3 is a shaded cell.\nNow the 3 at C3 sees too many cells. So D3 is a white cell.",
      set: [[19,2]] },
    // 10
    { hint: "Suppose A1 is a white cell.\nNow the 3 at A3 can not see enough cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 11
    { hint: "Suppose A2 is a white cell.\nNow the 3 at A3 can not see enough cells. So A2 is a shaded cell.",
      set: [[8,1]] },
    // 12
    { hint: "Suppose E1 is a shaded cell.\nNow the 6 at E2 sees too many cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 13
    { hint: "Suppose F1 is a shaded cell.\nNow the 6 at F2 sees too many cells. So F1 is a white cell.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose E3 is a shaded cell.\nNow the 6 at E2 sees too many cells. So E3 is a white cell.",
      set: [[20,2]] },
    // 15
    { hint: "Suppose G3 is a white cell.\nNow the 0 at H3 sees too many cells. So G3 is a shaded cell.",
      set: [[22,1]] },
    // 16
    { hint: "Suppose C4 is a shaded cell.\nNow the 3 at C3 sees too many cells. So C4 is a white cell.",
      set: [[26,2]] },
    // 17
    { hint: "Suppose F4 is a shaded cell.\nNow the 6 at F3 can not see enough cells. So F4 is a white cell.",
      set: [[29,2]] },
    // 18
    { hint: "Suppose G4 is a shaded cell.\nNow the 0 at G5 sees too many cells. So G4 is a white cell.",
      set: [[30,2]] },
    // 19
    { hint: "Suppose H4 is a white cell.\nNow the 0 at H3 sees too many cells. So H4 is a shaded cell.",
      set: [[31,1]] },
    // 20
    { hint: "Suppose B5 is a white cell.\nNow the 3 at B4 can not see enough cells. So B5 is a shaded cell.",
      set: [[33,1]] },
    // 21
    { hint: "Suppose D1 is a shaded cell.\nNow the 5 at B1 sees too many cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 22
    { hint: "Suppose C5 is a shaded cell.\nNow the 1 at A5 sees too many cells. So C5 is a white cell.",
      set: [[34,2]] },
    // 23
    { hint: "Suppose F5 is a shaded cell.\nNow the 6 at F3 can not see enough cells. So F5 is a white cell.",
      set: [[37,2]] },
    // 24
    { hint: "Suppose H5 is a shaded cell.\nNow the 0 at G5 sees too many cells. So H5 is a white cell.",
      set: [[39,2]] },
    // 25
    { hint: "Suppose A6 is a shaded cell.\nNow the 1 at A5 sees too many cells. So A6 is a white cell.",
      set: [[40,2]] },
    // 26
    { hint: "Suppose F6 is a shaded cell.\nNow the 6 at F3 can not see enough cells. So F6 is a white cell.",
      set: [[45,2]] },
    // 27
    { hint: "Suppose G6 is a shaded cell.\nNow the 0 at G5 sees too many cells. So G6 is a white cell.",
      set: [[46,2]] },
    // 28
    { hint: "Suppose H6 is a white cell.\nNow the 0 at H7 sees too many cells. So H6 is a shaded cell.",
      set: [[47,1]] },
    // 29
    { hint: "Suppose A7 is a white cell.\nNow the 1 at A8 sees too many cells. So A7 is a shaded cell.",
      set: [[48,1]] },
    // 30
    { hint: "Suppose E7 is a white cell.\nNow the 0 at E8 sees too many cells. So E7 is a shaded cell.",
      set: [[52,1]] },
    // 31
    { hint: "Suppose F7 is a shaded cell.\nNow the 6 at F3 can not see enough cells. So F7 is a white cell.",
      set: [[53,2]] },
    // 32
    { hint: "Suppose G7 is a white cell.\nNow the 0 at H7 sees too many cells. So G7 is a shaded cell.",
      set: [[54,1]] },
    // 33
    { hint: "Suppose B8 is a shaded cell.\nNow the 1 at A8 can not see enough cells. So B8 is a white cell.",
      set: [[57,2]] },
    // 34
    { hint: "Suppose B7 is a white cell.\nNow the 2 at B6 sees too many cells. So B7 is a shaded cell.",
      set: [[49,1]] },
    // 35
    { hint: "Suppose C6 is a shaded cell.\nNow the 2 at B6 can not see enough cells. So C6 is a white cell.",
      set: [[42,2]] },
    // 36
    { hint: "Suppose D6 is a white cell.\nNow the 2 at B6 sees too many cells. So D6 is a shaded cell.",
      set: [[43,1]] },
    // 37
    { hint: "Suppose E4 is a shaded cell.\nNow the 5 at D4 can not see enough cells. So E4 is a white cell.",
      set: [[28,2]] },
    // 38
    { hint: "Suppose D5 is a white cell.\nNow the 5 at D4 sees too many cells. So D5 is a shaded cell.",
      set: [[35,1]] },
    // 39
    { hint: "Suppose E6 is a shaded cell.\nNow the 4 at E5 can not see enough cells. So E6 is a white cell.",
      set: [[44,2]] },
    // 40
    { hint: "Suppose D7 is a white cell.\nNow the 3 at C7 sees too many cells. So D7 is a shaded cell.",
      set: [[51,1]] },
    // 41
    { hint: "Suppose C8 is a white cell.\nNow the 3 at C7 sees too many cells. So C8 is a shaded cell.",
      set: [[58,1]] },
    // 42
    { hint: "Suppose D8 is a white cell.\nNow the 0 at E8 sees too many cells. So D8 is a shaded cell.",
      set: [[59,1]] },
    // 43
    { hint: "Suppose F8 is a white cell.\nNow the 6 at F3 sees too many cells. So F8 is a shaded cell.",
      set: [[61,1]] },
    // 44
    { hint: "Suppose G8 is a white cell.\nNow the 2 at H8 can not see enough cells. So G8 is a shaded cell.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
