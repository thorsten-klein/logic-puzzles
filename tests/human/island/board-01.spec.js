// Island, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('island', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaXNsYW5kIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMi4uMDIuLjAwMDIuLjAyLi4wMC4uMDMwMDAwMDEwMS4uLi4wMS4uLi4uLjAxLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a shaded cell.\nNow the 2 at B1 can not reach that many white cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 2
    { hint: "Suppose C2 is a shaded cell.\nNow the 2 at B1 can not reach that many white cells. So C2 is a white cell.",
      set: [[7,2]] },
    // 3
    { hint: "Suppose E1 is a white cell.\nNow the 2 at D1 reaches more white cells than that. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 4
    { hint: "Suppose E2 is a white cell.\nNow the 2 at D2 reaches more white cells than that. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose B3 is a white cell.\nNow the 2 at B2 reaches more white cells than that. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Suppose C4 is a shaded cell.\nNow the 3 at C3 can not reach that many white cells. So C4 is a white cell.",
      set: [[17,2]] },
    // 7
    { hint: "Suppose D4 is a white cell.\nNow the 3 at C3 reaches more white cells than that. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 8
    { hint: "Suppose A5 is a shaded cell.\nNow the 1 at A4 can not reach that many white cells. So A5 is a white cell.",
      set: [[20,2]] },
    // 9
    { hint: "Suppose B5 is a white cell.\nNow the 1 at A4 reaches more white cells than that. So B5 is a shaded cell.",
      set: [[21,1]] },
    // 10
    { hint: "Suppose C5 is a white cell.\nNow the 3 at C3 reaches more white cells than that. So C5 is a shaded cell.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
