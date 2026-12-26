// Mobiriti, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mobiriti', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibW9iaXJpdGkiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMi4yLi4uMC4wLi4uLi4uMS4wLjAuIn19',
  steps: [
    // 1
    { hint: "Suppose A2 is a white cell.\nNow the 0 at A3 reaches more empty white cells than that. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose C2 is a white cell.\nNow the 0 at C3 reaches more empty white cells than that. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "Suppose B3 is a white cell.\nNow the 0 at A3 reaches more empty white cells than that. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 4
    { hint: "Suppose B1 is a shaded cell.\nNow the 2 at B2 can not reach that many empty cells. So B1 is a white cell.",
      set: [[1,2]] },
    // 5
    { hint: "Suppose D3 is a white cell.\nNow the 0 at C3 reaches more empty white cells than that. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 6
    { hint: "Suppose A4 is a white cell.\nNow the 0 at A3 reaches more empty white cells than that. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 7
    { hint: "Suppose B4 is a white cell.\nNow the 0 at B5 reaches more empty white cells than that. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 8
    { hint: "Suppose C4 is a white cell.\nNow the 0 at C3 reaches more empty white cells than that. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 9
    { hint: "Suppose D4 is a white cell.\nNow the 0 at D5 reaches more empty white cells than that. So D4 is a shaded cell.",
      set: [[18,1]] },
    // 10
    { hint: "Suppose A5 is a white cell.\nNow the 0 at B5 reaches more empty white cells than that. So A5 is a shaded cell.",
      set: [[20,1]] },
    // 11
    { hint: "Suppose C5 is a white cell.\nNow the 0 at B5 reaches more empty white cells than that. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 12
    { hint: "Suppose E5 is a white cell.\nNow the 0 at D5 reaches more empty white cells than that. So E5 is a shaded cell.",
      set: [[24,1]] },
    // 13
    { hint: "Suppose E3 is a shaded cell.\nNow the 1 at E4 can not reach that many empty cells. So E3 is a white cell.",
      set: [[14,2]] },
    // 14
    { hint: "Suppose E2 is a white cell.\nNow the 1 at E4 reaches more empty white cells than that. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nNow the 2 at E1 can not reach that many empty cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose C1 is a white cell.\nNow the 2 at E1 reaches more empty white cells than that. So C1 is a shaded cell.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
