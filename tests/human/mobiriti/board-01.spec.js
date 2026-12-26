// Mobiriti, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mobiriti', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibW9iaXJpdGkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLjAuLjEuMC4uLi4uMS4wIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the 0 at A1 reaches more empty white cells than that. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose D1 is a white cell.\nNow the 0 at C1 reaches more empty white cells than that. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 3
    { hint: "Suppose A2 is a white cell.\nNow the 0 at A1 reaches more empty white cells than that. So A2 is a shaded cell.",
      set: [[4,1]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nNow the 0 at C1 reaches more empty white cells than that. So C2 is a shaded cell.",
      set: [[6,1]] },
    // 5
    { hint: "Suppose B3 is a shaded cell.\nNow the 1 at B2 can not reach that many empty cells. So B3 is a white cell.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nNow the 1 at B2 reaches more empty white cells than that. So A3 is a shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow the 1 at B2 reaches more empty white cells than that. So C3 is a shaded cell.",
      set: [[10,1]] },
    // 8
    { hint: "Suppose D3 is a white cell.\nNow the 0 at D2 reaches more empty white cells than that. So D3 is a shaded cell.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose A4 is a white cell.\nNow the 1 at B2 reaches more empty white cells than that. So A4 is a shaded cell.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nNow the 1 at B2 reaches more empty white cells than that. So C4 is a shaded cell.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
