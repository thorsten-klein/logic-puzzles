// Mobiriti, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mobiriti', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9iaXJpdGkiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMDIuLi4uLjAuMi4wLjAuMC4wLjAuIn19',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the 0 at E1 reaches more empty white cells than that. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose B2 is a white cell.\nNow the 0 at B3 reaches more empty white cells than that. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Suppose E2 is a white cell.\nNow the 0 at E1 reaches more empty white cells than that. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 4
    { hint: "Suppose A3 is a white cell.\nNow the 0 at B3 reaches more empty white cells than that. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 5
    { hint: "Suppose A1 is a shaded cell.\nNow the 2 at A2 can not reach that many empty cells. So A1 is a white cell.",
      set: [[0,2]] },
    // 6
    { hint: "Suppose B1 is a shaded cell.\nNow the 2 at A2 can not reach that many empty cells. So B1 is a white cell.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose C1 is a white cell.\nNow the 2 at A2 reaches more empty white cells than that. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 8
    { hint: "Suppose C3 is a white cell.\nNow the 0 at B3 reaches more empty white cells than that. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 9
    { hint: "Suppose E3 is a white cell.\nNow the 0 at E4 reaches more empty white cells than that. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 10
    { hint: "Suppose B4 is a white cell.\nNow the 0 at B3 reaches more empty white cells than that. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nNow the 0 at C4 reaches more empty white cells than that. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 12
    { hint: "Suppose C2 is a shaded cell.\nNow the 2 at D3 can not reach that many empty cells. So C2 is a white cell.",
      set: [[7,2]] },
    // 13
    { hint: "Suppose D2 is a shaded cell.\nNow the 2 at D3 can not reach that many empty cells. So D2 is a white cell.",
      set: [[8,2]] },
    // 14
    { hint: "Suppose A5 is a white cell.\nNow the 0 at A4 reaches more empty white cells than that. So A5 is a shaded cell.",
      set: [[20,1]] },
    // 15
    { hint: "Suppose C5 is a white cell.\nNow the 0 at C4 reaches more empty white cells than that. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 16
    { hint: "Suppose E5 is a white cell.\nNow the 0 at E4 reaches more empty white cells than that. So E5 is a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
