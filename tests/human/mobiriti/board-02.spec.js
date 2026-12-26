// Mobiriti, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mobiriti', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibW9iaXJpdGkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwLjQuLi4uLi4uLjAwLjAuIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the 0 at A1 reaches more empty white cells than that. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the 0 at A1 reaches more empty white cells than that. So A2 is a shaded cell.",
      set: [[4,1]] },
    // 3
    { hint: "Suppose D2 is a white cell.\nNow the 0 at D3 reaches more empty white cells than that. So D2 is a shaded cell.",
      set: [[7,1]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nNow the 4 at C1 can not reach that many empty cells. So C2 is a white cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose A3 is a white cell.\nNow the 0 at A4 reaches more empty white cells than that. So A3 is a shaded cell.",
      set: [[8,1]] },
    // 6
    { hint: "Suppose C3 is a white cell.\nNow the 0 at D3 reaches more empty white cells than that. So C3 is a shaded cell.",
      set: [[10,1]] },
    // 7
    { hint: "Suppose B2 is a shaded cell.\nNow the 4 at C1 can not reach that many empty cells. So B2 is a white cell.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose B3 is a shaded cell.\nNow the 4 at C1 can not reach that many empty cells. So B3 is a white cell.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose B4 is a white cell.\nNow the 0 at A4 reaches more empty white cells than that. So B4 is a shaded cell.",
      set: [[13,1]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nNow the 4 at C1 can not reach that many empty cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nNow the 0 at D3 reaches more empty white cells than that. So D4 is a shaded cell.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
