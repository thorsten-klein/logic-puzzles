// Kuroclone, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroclone', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb2Nsb25lIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDQwNDA0MDAwMDAwMDQwNDA0MDQwMTAwMDMwMzA0MDEwMTAwMDMwMzAzMDMwMTAyMDMwMzAzMDIwMjAyMDMwMjAyMDIwMjAyIiwibiI6IjEyLDAsMTIsMTQsMCwwLDAsMCwwLDAsMCwwLDE0LDAsMCwwLDAsMTEsMTIsMCwwLDAsMCwwLDAsMCwyMiwwLDExLDIyLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "The arrow points to a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "The arrow points to a shaded cell.",
      set: [[8,1]] },
    // 3
    { hint: "The arrow points to a shaded cell.",
      set: [[4,1]] },
    // 4
    { hint: "Shaded cells in different rooms never touch.",
      set: [[10,2]] },
    // 5
    { hint: "The arrow points to a shaded cell.",
      set: [[13,1]] },
    // 6
    { hint: "Shaded cells in different rooms never touch.",
      set: [[7,2]] },
    // 7
    { hint: "Shaded cells in different rooms never touch.",
      set: [[14,2]] },
    // 8
    { hint: "The arrow points to a shaded cell.",
      set: [[11,1]] },
    // 9
    { hint: "The arrow points to a shaded cell.",
      set: [[24,1]] },
    // 10
    { hint: "The arrow points to a shaded cell.",
      set: [[32,1]] },
    // 11
    { hint: "The arrow points to a shaded cell.",
      set: [[22,1]] },
    // 12
    { hint: "Shaded cells in different rooms never touch.",
      set: [[21,2]] },
    // 13
    { hint: "Shaded cells in different rooms never touch.",
      set: [[23,2]] },
    // 14
    { hint: "The arrow points to a shaded cell.",
      set: [[35,1]] },
    // 15
    { hint: "Suppose F1 is a shaded cell.\nNow the 1 at D1 points to an area that is too big. So F1 is a white cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose D2 is a shaded cell.\nNow the 1 at C1 points to an area that is too big. So D2 is a white cell.",
      set: [[9,2]] },
    // 17
    { hint: "Suppose B1 is a shaded cell.\nNow the room at A1 has more than two shaded areas. So B1 is a white cell.",
      set: [[1,2]] },
    // 18
    { hint: "Suppose E3 is a shaded cell.\nNow the 1 at E5 points to an area that is too big. So E3 is a white cell.",
      set: [[16,2]] },
    // 19
    { hint: "Suppose D3 is a white cell.\nNow the room at E2 is full, but it does not have two shaded areas. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 20
    { hint: "Suppose B4 is a shaded cell.\nNow the 1 at A3 points to an area that is too big. So B4 is a white cell.",
      set: [[19,2]] },
    // 21
    { hint: "Suppose B5 is a shaded cell.\nNow the 1 at A4 points to an area that is too big. So B5 is a white cell.",
      set: [[25,2]] },
    // 22
    { hint: "Suppose A6 is a shaded cell.\nNow the 1 at A4 points to an area that is too big. So A6 is a white cell.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose C4 is a shaded cell.\nNow the room at A3 has more than two shaded areas. So C4 is a white cell.",
      set: [[20,2]] },
    // 24
    { hint: "Suppose E6 is a white cell.\nNow the 2 at F5 points to an area that is too small. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 25
    { hint: "Suppose D6 is a shaded cell.\nNow the 2 at C5 points to an area that is too big. So D6 is a white cell.",
      set: [[33,2]] },
    // 26
    { hint: "Suppose D5 is a shaded cell.\nNow the two shaded areas at D5 and E6 have different shapes. So D5 is a white cell.",
      set: [[27,2]] },
    // 27
    { hint: "Suppose B6 is a white cell.\nNow the 2 at C5 points to an area that is too small. So B6 is a shaded cell.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
