// Miraringutairu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miraringutairu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlyYXJpbmd1dGFpcnUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDAsMCwwLDMsMCwzLDAsMCwwLDEsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDQsMCw0LDEsMCwwLDEsMSwwLDEsMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D1 is a shaded cell.\nNow the shaded area at D1 does not fit its number. So D1 is a white cell.",
      set: [[3,2]] },
    // 2
    { hint: "Suppose F1 is a shaded cell.\nNow the shaded area at E1 does not fit its number. So F1 is a white cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose B2 is a shaded cell.\nNow the shaded area at A2 does not fit its number. So B2 is a white cell.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded area at E1 does not fit its number. So D2 is a white cell.",
      set: [[9,2]] },
    // 5
    { hint: "Suppose F2 is a shaded cell.\nNow the shaded area at E1 does not fit its number. So F2 is a white cell.",
      set: [[11,2]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nNow the shaded area at A2 does not fit its number. So A3 is a white cell.",
      set: [[12,2]] },
    // 7
    { hint: "Suppose A1 is a white cell.\nNow the shaded area at A2 does not fit its number. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nNow the shaded area at A1 does not fit its number. So B1 is a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose E3 is a shaded cell.\nNow the shaded area at E1 does not fit its number. So E3 is a white cell.",
      set: [[16,2]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nNow the shaded area at B3 does not fit its number. So B4 is a white cell.",
      set: [[19,2]] },
    // 11
    { hint: "Suppose C3 is a white cell.\nNow the shaded area at B3 does not fit its number. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded area at C2 does not fit its number. So C2 is a white cell.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose C1 is a shaded cell.\nNow the shaded area at C1 is closed, but it has no given cell. So C1 is a white cell.",
      set: [[2,2]] },
    // 14
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded area at B3 does not fit its number. So D3 is a white cell.",
      set: [[15,2]] },
    // 15
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded area at B3 does not fit its number. So C4 is a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose D4 is a shaded cell.\nNow the shaded area at D4 does not fit its number. So D4 is a white cell.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose E4 is a shaded cell.\nNow the shaded area at E4 does not fit its number. So E4 is a white cell.",
      set: [[22,2]] },
    // 18
    { hint: "Suppose A5 is a shaded cell.\nNow the shaded area at A5 does not fit its number. So A5 is a white cell.",
      set: [[24,2]] },
    // 19
    { hint: "Suppose A4 is a shaded cell.\nNow the shaded area at A4 is closed, but it has no given cell. So A4 is a white cell.",
      set: [[18,2]] },
    // 20
    { hint: "Suppose C5 is a shaded cell.\nNow the shaded area at B5 does not fit its number. So C5 is a white cell.",
      set: [[26,2]] },
    // 21
    { hint: "Suppose F5 is a shaded cell.\nNow the shaded area at F4 does not fit its number. So F5 is a white cell.",
      set: [[29,2]] },
    // 22
    { hint: "Suppose A6 is a shaded cell.\nNow the shaded area at B5 does not fit its number. So A6 is a white cell.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded area at B5 does not fit its number. So D6 is a white cell.",
      set: [[33,2]] },
    // 24
    { hint: "Suppose F6 is a shaded cell.\nNow the shaded area at D5 does not fit its number. So F6 is a white cell.",
      set: [[35,2]] },
    // 25
    { hint: "Suppose F3 is a white cell.\nNow a shaded area does not touch its copy at a corner. So F3 is a shaded cell.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
