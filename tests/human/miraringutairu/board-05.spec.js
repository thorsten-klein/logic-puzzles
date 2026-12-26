// Miraringutairu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miraringutairu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWlyYXJpbmd1dGFpcnUiLCJkIjp7InIiOjgsImMiOjgsImciOiIwLDAsMCwxLDAsMCwwLDAsMCwzLDEsMCwyLDAsMSwzLDAsMCwwLDAsMCwxLDAsMCwxLDAsMSwzLDAsMywwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw1LDAsMSwxLDAsMCwxLDEsMCw1LDEsMCwyLDAsMCwwLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nNow the shaded area at B1 does not fit its number. So B1 is a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose C1 is a shaded cell.\nNow the shaded area at C1 does not fit its number. So C1 is a white cell.",
      set: [[2,2]] },
    // 3
    { hint: "Suppose E1 is a shaded cell.\nNow the shaded area at D1 does not fit its number. So E1 is a white cell.",
      set: [[4,2]] },
    // 4
    { hint: "Suppose G1 is a shaded cell.\nNow the shaded area at G1 does not fit its number. So G1 is a white cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose H1 is a shaded cell.\nNow the shaded area at H1 does not fit its number. So H1 is a white cell.",
      set: [[7,2]] },
    // 6
    { hint: "Suppose A2 is a shaded cell.\nNow the shaded area at A2 does not fit its number. So A2 is a white cell.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose A1 is a shaded cell.\nNow the shaded area at A1 is closed, but it has no given cell. So A1 is a white cell.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded area at D1 does not fit its number. So D2 is a white cell.",
      set: [[11,2]] },
    // 9
    { hint: "Suppose F2 is a shaded cell.\nNow the shaded area at E2 does not fit its number. So F2 is a white cell.",
      set: [[13,2]] },
    // 10
    { hint: "Suppose F1 is a shaded cell.\nNow the shaded area at F1 is closed, but it has no given cell. So F1 is a white cell.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded area at B2 does not fit its number. So B3 is a white cell.",
      set: [[17,2]] },
    // 12
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded area at B2 does not fit its number. So C3 is a white cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded area at D3 does not fit its number. So D3 is a white cell.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose E3 is a shaded cell.\nNow the shaded area at E2 does not fit its number. So E3 is a white cell.",
      set: [[20,2]] },
    // 15
    { hint: "Suppose G3 is a shaded cell.\nNow the shaded area at G2 does not fit its number. So G3 is a white cell.",
      set: [[22,2]] },
    // 16
    { hint: "Suppose H3 is a shaded cell.\nNow the shaded area at G2 does not fit its number. So H3 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose B4 is a shaded cell.\nNow the shaded area at A4 does not fit its number. So B4 is a white cell.",
      set: [[25,2]] },
    // 18
    { hint: "Suppose E4 is a shaded cell.\nNow the shaded area at F3 does not fit its number. So E4 is a white cell.",
      set: [[28,2]] },
    // 19
    { hint: "Suppose G4 is a shaded cell.\nNow the shaded area at F3 does not fit its number. So G4 is a white cell.",
      set: [[30,2]] },
    // 20
    { hint: "Suppose A5 is a shaded cell.\nNow the shaded area at A4 does not fit its number. So A5 is a white cell.",
      set: [[32,2]] },
    // 21
    { hint: "Suppose C5 is a shaded cell.\nNow the shaded area at C4 does not fit its number. So C5 is a white cell.",
      set: [[34,2]] },
    // 22
    { hint: "Suppose D5 is a shaded cell.\nNow the shaded area at C4 does not fit its number. So D5 is a white cell.",
      set: [[35,2]] },
    // 23
    { hint: "Suppose F5 is a shaded cell.\nNow the shaded area at F3 does not fit its number. So F5 is a white cell.",
      set: [[37,2]] },
    // 24
    { hint: "Suppose H5 is a shaded cell.\nNow the shaded area at H5 does not fit its number. So H5 is a white cell.",
      set: [[39,2]] },
    // 25
    { hint: "Suppose H4 is a shaded cell.\nNow the shaded area at H4 is closed, but it has no given cell. So H4 is a white cell.",
      set: [[31,2]] },
    // 26
    { hint: "Suppose B6 is a white cell.\nNow the shaded area at B5 does not fit its number. So B6 is a shaded cell.",
      set: [[41,1]] },
    // 27
    { hint: "Suppose A6 is a shaded cell.\nNow the shaded area at B5 does not fit its number. So A6 is a white cell.",
      set: [[40,2]] },
    // 28
    { hint: "Suppose C6 is a shaded cell.\nNow the shaded area at B5 does not fit its number. So C6 is a white cell.",
      set: [[42,2]] },
    // 29
    { hint: "Suppose G6 is a shaded cell.\nNow the shaded area at F6 does not fit its number. So G6 is a white cell.",
      set: [[46,2]] },
    // 30
    { hint: "Suppose G5 is a shaded cell.\nNow the shaded area at G5 is closed, but it has no given cell. So G5 is a white cell.",
      set: [[38,2]] },
    // 31
    { hint: "Suppose B7 is a shaded cell.\nNow the shaded area at B5 does not fit its number. So B7 is a white cell.",
      set: [[49,2]] },
    // 32
    { hint: "Suppose F7 is a shaded cell.\nNow the shaded area at F6 does not fit its number. So F7 is a white cell.",
      set: [[53,2]] },
    // 33
    { hint: "Suppose E6 is a white cell.\nNow the shaded area at F6 does not fit its number. So E6 is a shaded cell.",
      set: [[44,1]] },
    // 34
    { hint: "Suppose E5 is a shaded cell.\nNow the shaded area at E5 does not fit its number. So E5 is a white cell.",
      set: [[36,2]] },
    // 35
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded area at D6 does not fit its number. So D6 is a white cell.",
      set: [[43,2]] },
    // 36
    { hint: "Suppose C7 is a shaded cell.\nNow the shaded area at E6 does not fit its number. So C7 is a white cell.",
      set: [[50,2]] },
    // 37
    { hint: "Suppose A8 is a shaded cell.\nNow the shaded area at A7 does not fit its number. So A8 is a white cell.",
      set: [[56,2]] },
    // 38
    { hint: "Suppose C8 is a shaded cell.\nNow the shaded area at B8 does not fit its number. So C8 is a white cell.",
      set: [[58,2]] },
    // 39
    { hint: "Suppose D8 is a shaded cell.\nNow the shaded area at E6 does not fit its number. So D8 is a white cell.",
      set: [[59,2]] },
    // 40
    { hint: "Suppose E8 is a shaded cell.\nNow the shaded area at E6 does not fit its number. So E8 is a white cell.",
      set: [[60,2]] },
    // 41
    { hint: "Suppose F8 is a shaded cell.\nNow the shaded area at H6 does not fit its number. So F8 is a white cell.",
      set: [[61,2]] },
    // 42
    { hint: "Suppose H8 is a shaded cell.\nNow the shaded area at H6 does not fit its number. So H8 is a white cell.",
      set: [[63,2]] },
    // 43
    { hint: "Suppose A3 is a white cell.\nNow a shaded area does not touch its copy at a corner. So A3 is a shaded cell.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
