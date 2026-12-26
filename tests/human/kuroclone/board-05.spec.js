// Kuroclone, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDIwMjAyMDIwMTAxMDEwNTAyMDIwMjAzMDEwMTAxMDUwMjAyMDMwMzAxMDEwMTA1MDIwMjAzMDMwNjAxMDEwNTA3MDcwNzAzMDYwNjA2MDUwNzA3MDcwNDA0MDYwNjA1MDcwNzA0MDQwNDA0MDQwNDA0MDQwNDA0MDQwMDAwMDAiLCJuIjoiMjQsMCwwLDM0LDAsMzQsMCwwLDIyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDIxLDAsMCwwLDAsMCwwLDAsMTIsMCwwLDAsMTMsMTIsMCwxMiwwLDE0LDAsMCwwLDAsMCwwLDIyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMjEsMTQsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[4,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[7,2]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[16,1]] },
    // 6
    { hint: "The arrow points to a shaded cell.",
      set: [[40,1]] },
    // 7
    { hint: "The arrow points to a shaded cell.",
      set: [[35,1]] },
    // 8
    { hint: "Shaded cells in different rooms never touch.",
      set: [[34,2]] },
    // 9
    { hint: "Shaded cells in different rooms never touch.",
      set: [[43,2]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[45,1]] },
    // 11
    { hint: "The arrow points to a shaded cell.",
      set: [[47,1]] },
    // 12
    { hint: "The arrow points to a shaded cell.",
      set: [[42,1]] },
    // 13
    { hint: "Shaded cells in different rooms never touch.",
      set: [[50,2]] },
    // 14
    { hint: "Shaded cells in different rooms never touch.",
      set: [[44,2]] },
    // 15
    { hint: "Shaded cells in different rooms never touch.",
      set: [[53,2]] },
    // 16
    { hint: "Shaded cells in different rooms never touch.",
      set: [[46,2]] },
    // 17
    { hint: "Shaded cells in different rooms never touch.",
      set: [[55,2]] },
    // 18
    { hint: "The arrow points to a shaded cell.",
      set: [[56,1]] },
    // 19
    { hint: "The arrow points to a shaded cell.",
      set: [[51,1]] },
    // 20
    { hint: "The arrow points to a shaded cell.",
      set: [[61,1]] },
    // 21
    { hint: "Suppose E2 is a white cell.\nNow the 3 at D1 points to an area that is too small. So E2 is a shaded cell.",
      set: [[12,1]] },
    // 22
    { hint: "Shaded cells in different rooms never touch.",
      set: [[11,2]] },
    // 23
    { hint: "Suppose G2 is a white cell.\nNow the 3 at F1 points to an area that is too small. So G2 is a shaded cell.",
      set: [[14,1]] },
    // 24
    { hint: "Shaded cells in different rooms never touch.",
      set: [[15,2]] },
    // 25
    { hint: "Suppose F2 is a shaded cell.\nNow the 3 at D1 points to an area that is too big. So F2 is a white cell.",
      set: [[13,2]] },
    // 26
    { hint: "Suppose B3 is a white cell.\nNow the 2 at A2 points to an area that is too small. So B3 is a shaded cell.",
      set: [[17,1]] },
    // 27
    { hint: "Shaded cells in different rooms never touch.",
      set: [[18,2]] },
    // 28
    { hint: "Suppose B2 is a shaded cell.\nNow the 2 at A1 points to an area that is too big. So B2 is a white cell.",
      set: [[9,2]] },
    // 29
    { hint: "Suppose C1 is a white cell.\nNow the 2 at A1 points to an area that is too small. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 30
    { hint: "Suppose C2 is a shaded cell.\nNow the 2 at A1 points to an area that is too big. So C2 is a white cell.",
      set: [[10,2]] },
    // 31
    { hint: "Suppose E3 is a white cell.\nNow the 3 at D1 points to an area that is too small. So E3 is a shaded cell.",
      set: [[20,1]] },
    // 32
    { hint: "Shaded cells in different rooms never touch.",
      set: [[19,2]] },
    // 33
    { hint: "Shaded cells in different rooms never touch.",
      set: [[28,2]] },
    // 34
    { hint: "Suppose F3 is a shaded cell.\nNow the 3 at D1 points to an area that is too big. So F3 is a white cell.",
      set: [[21,2]] },
    // 35
    { hint: "Suppose G3 is a white cell.\nNow the 3 at F1 points to an area that is too small. So G3 is a shaded cell.",
      set: [[22,1]] },
    // 36
    { hint: "Shaded cells in different rooms never touch.",
      set: [[23,2]] },
    // 37
    { hint: "Suppose B4 is a shaded cell.\nNow the 2 at A2 points to an area that is too big. So B4 is a white cell.",
      set: [[25,2]] },
    // 38
    { hint: "Suppose D4 is a shaded cell.\nNow the 1 at E5 points to an area that is too big. So D4 is a white cell.",
      set: [[27,2]] },
    // 39
    { hint: "Suppose C4 is a white cell.\nNow the room at D2 is full, but it does not have two shaded areas. So C4 is a shaded cell.",
      set: [[26,1]] },
    // 40
    { hint: "Suppose G4 is a shaded cell.\nNow the 3 at F1 points to an area that is too big. So G4 is a white cell.",
      set: [[30,2]] },
    // 41
    { hint: "Suppose F4 is a shaded cell.\nNow the room at E1 has more than two shaded areas. So F4 is a white cell.",
      set: [[29,2]] },
    // 42
    { hint: "Suppose H4 is a white cell.\nNow the room at H1 is full, but it does not have two shaded areas. So H4 is a shaded cell.",
      set: [[31,1]] },
    // 43
    { hint: "Suppose B5 is a shaded cell.\nNow the room at A5 has more than two shaded areas. So B5 is a white cell.",
      set: [[33,2]] },
    // 44
    { hint: "Suppose G5 is a white cell.\nNow the room at E4 is full, but it does not have two shaded areas. So G5 is a shaded cell.",
      set: [[38,1]] },
    // 45
    { hint: "Suppose B7 is a shaded cell.\nNow the room at A5 is full, but it does not have two shaded areas. So B7 is a white cell.",
      set: [[49,2]] },
    // 46
    { hint: "Suppose E7 is a white cell.\nNow the 2 at D8 points to an area that is too small. So E7 is a shaded cell.",
      set: [[52,1]] },
    // 47
    { hint: "Suppose B8 is a white cell.\nNow the 2 at A7 points to an area that is too small. So B8 is a shaded cell.",
      set: [[57,1]] },
    // 48
    { hint: "Suppose C8 is a shaded cell.\nNow the 2 at A7 points to an area that is too big. So C8 is a white cell.",
      set: [[58,2]] },
    // 49
    { hint: "Suppose G7 is a shaded cell.\nNow the room at D6 is full, but it does not have two shaded areas. So G7 is a white cell.",
      set: [[54,2]] },
    // 50
    { hint: "Suppose G8 is a shaded cell.\nNow the 1 at E8 points to an area that is too big. So G8 is a white cell.",
      set: [[62,2]] },
    // 51
    { hint: "Suppose H8 is a white cell.\nNow the room at F8 is full, but it does not have two shaded areas. So H8 is a shaded cell.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
