// Mobiriti, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mobiriti', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9iaXJpdGkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLi4xLi4xLi4wLi4uMC4wLi4uMC4uMy4uIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the 0 at A1 reaches more empty white cells than that. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose E1 is a white cell.\nNow the 0 at E2 reaches more empty white cells than that. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 3
    { hint: "Suppose A2 is a white cell.\nNow the 0 at A1 reaches more empty white cells than that. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose D2 is a white cell.\nNow the 0 at E2 reaches more empty white cells than that. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose C1 is a shaded cell.\nNow the 1 at D1 can not reach that many empty cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nNow the 1 at D1 reaches more empty white cells than that. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose A3 is a white cell.\nNow the 0 at A4 reaches more empty white cells than that. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 8
    { hint: "Suppose B3 is a shaded cell.\nNow the 1 at B2 can not reach that many empty cells. So B3 is a white cell.",
      set: [[11,2]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nNow the 1 at B2 reaches more empty white cells than that. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose E3 is a white cell.\nNow the 0 at E2 reaches more empty white cells than that. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "Suppose B4 is a white cell.\nNow the 1 at B2 reaches more empty white cells than that. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 12
    { hint: "Suppose D4 is a white cell.\nNow the 0 at D3 reaches more empty white cells than that. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 13
    { hint: "Suppose A5 is a white cell.\nNow the 0 at A4 reaches more empty white cells than that. So A5 is a shaded cell.",
      set: [[20,1]] },
    // 14
    { hint: "Suppose D5 is a shaded cell.\nNow the 3 at C5 can not reach that many empty cells. So D5 is a white cell.",
      set: [[23,2]] },
    // 15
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
