// Miraringutairu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miraringutairu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWlyYXJpbmd1dGFpcnUiLCJkIjp7InIiOjcsImMiOjcsImciOiIwLDAsMSwwLDAsMCwwLDAsMSwwLDUsMCwyLDAsMCwwLDUsMCwwLDAsMiwwLDEsMCwxLDAsMCwwLDAsMCwwLDQsMSwwLDAsMCwwLDQsMCwwLDEsMywwLDEsMCwxLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Suppose F1 is a shaded cell.\nNow the shaded area at F1 does not fit its number. So F1 is a white cell.",
      set: [[5,2]] },
    // 2
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded area at C1 does not fit its number. So C2 is a white cell.",
      set: [[9,2]] },
    // 3
    { hint: "Suppose E2 is a shaded cell.\nNow the shaded area at D2 does not fit its number. So E2 is a white cell.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose G2 is a shaded cell.\nNow the shaded area at F2 does not fit its number. So G2 is a white cell.",
      set: [[13,2]] },
    // 5
    { hint: "Suppose G1 is a shaded cell.\nNow the shaded area at G1 is closed, but it has no given cell. So G1 is a white cell.",
      set: [[6,2]] },
    // 6
    { hint: "Suppose D3 is a shaded cell.\nNow the shaded area at D2 does not fit its number. So D3 is a white cell.",
      set: [[17,2]] },
    // 7
    { hint: "Suppose D1 is a white cell.\nNow the shaded area at D2 does not fit its number. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nNow the shaded area at B1 does not fit its number. So B1 is a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nNow the shaded area at C1 does not fit its number. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "Suppose F3 is a shaded cell.\nNow the shaded area at F2 does not fit its number. So F3 is a white cell.",
      set: [[19,2]] },
    // 11
    { hint: "Suppose C4 is a shaded cell.\nNow the shaded area at C3 does not fit its number. So C4 is a white cell.",
      set: [[23,2]] },
    // 12
    { hint: "Suppose B3 is a white cell.\nNow the shaded area at C3 does not fit its number. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 13
    { hint: "Suppose A2 is a shaded cell.\nNow the shaded area at A2 does not fit its number. So A2 is a white cell.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nNow the shaded area at A1 is closed, but it has no given cell. So A1 is a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "Suppose A3 is a shaded cell.\nNow the shaded area at B2 does not fit its number. So A3 is a white cell.",
      set: [[14,2]] },
    // 16
    { hint: "Suppose A4 is a shaded cell.\nNow the shaded area at B2 does not fit its number. So A4 is a white cell.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose E4 is a shaded cell.\nNow the shaded area at D4 does not fit its number. So E4 is a white cell.",
      set: [[25,2]] },
    // 18
    { hint: "Suppose E3 is a shaded cell.\nNow the shaded area at E3 is closed, but it has no given cell. So E3 is a white cell.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose G4 is a shaded cell.\nNow the shaded area at G3 does not fit its number. So G4 is a white cell.",
      set: [[27,2]] },
    // 20
    { hint: "Suppose B5 is a shaded cell.\nNow the shaded area at B2 does not fit its number. So B5 is a white cell.",
      set: [[29,2]] },
    // 21
    { hint: "Suppose C5 is a shaded cell.\nNow the shaded area at D4 does not fit its number. So C5 is a white cell.",
      set: [[30,2]] },
    // 22
    { hint: "Suppose F5 is a shaded cell.\nNow the shaded area at D4 does not fit its number. So F5 is a white cell.",
      set: [[33,2]] },
    // 23
    { hint: "Suppose F4 is a shaded cell.\nNow the shaded area at F4 is closed, but it has no given cell. So F4 is a white cell.",
      set: [[26,2]] },
    // 24
    { hint: "Suppose G5 is a shaded cell.\nNow the shaded area at G5 does not fit its number. So G5 is a white cell.",
      set: [[34,2]] },
    // 25
    { hint: "Suppose D6 is a shaded cell.\nNow the shaded area at D4 does not fit its number. So D6 is a white cell.",
      set: [[38,2]] },
    // 26
    { hint: "Suppose E6 is a shaded cell.\nNow the shaded area at D4 does not fit its number. So E6 is a white cell.",
      set: [[39,2]] },
    // 27
    { hint: "Suppose C7 is a shaded cell.\nNow the shaded area at C6 does not fit its number. So C7 is a white cell.",
      set: [[44,2]] },
    // 28
    { hint: "Suppose B6 is a white cell.\nNow the shaded area at C6 does not fit its number. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 29
    { hint: "Suppose A6 is a shaded cell.\nNow the shaded area at A6 does not fit its number. So A6 is a white cell.",
      set: [[35,2]] },
    // 30
    { hint: "Suppose A5 is a shaded cell.\nNow the shaded area at A5 is closed, but it has no given cell. So A5 is a white cell.",
      set: [[28,2]] },
    // 31
    { hint: "Suppose A7 is a shaded cell.\nNow the shaded area at B6 does not fit its number. So A7 is a white cell.",
      set: [[42,2]] },
    // 32
    { hint: "Suppose F7 is a shaded cell.\nNow the shaded area at F6 does not fit its number. So F7 is a white cell.",
      set: [[47,2]] },
    // 33
    { hint: "Suppose G7 is a shaded cell.\nNow the shaded area at F6 does not fit its number. So G7 is a white cell.",
      set: [[48,2]] },
    // 34
    { hint: "Suppose E7 is a white cell.\nNow a shaded area does not touch its copy at a corner. So E7 is a shaded cell.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
