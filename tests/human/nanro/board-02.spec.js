// Nanro, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIwMjAzMDMwMzAzMDIwMjAyMDUwNTAyMDIwMjAxMDEwNDA0MDEwMTAxMDAwMDAxMDEwMSIsIm4iOiIwMTAwMDAwMDAwMDQwMDExMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This room already has its 1 numbered cells.",
      set: [[13,2],[17,2],[18,2],[19,2],[22,2],[23,2],[24,2]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[2,2],[3,2],[4,2]] },
    // 3
    { hint: "This room already has its 1 numbered cells.",
      set: [[16,2]] },
    // 4
    { hint: "Suppose C2 is an empty cell.\nNow B1 and E3 can no longer connect. So C2 is a numbered cell.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose D2 is an empty cell.\nNow B1 and E3 can no longer connect. So D2 is a numbered cell.",
      set: [[8,1]] },
    // 6
    { hint: "Suppose E2 is an empty cell.\nNow B1 and E3 can no longer connect. So E2 is a numbered cell.",
      set: [[9,1]] },
    // 7
    { hint: "Suppose A3 is an empty cell.\nNow B1 and A4 can no longer connect. So A3 is a numbered cell.",
      set: [[10,1]] },
    // 8
    { hint: "Suppose A1 is a numbered cell.\nThen A2, B2 and C3 are empty cells, since the room at B3 already has its 4 numbered cells.\nNow A1 and C2 can no longer connect. So A1 is an empty cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose B2 is an empty cell.\nNow B1 and C2 can no longer connect. So B2 is a numbered cell.",
      set: [[6,1]] },
    // 10
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[5,2]] },
    // 11
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose A5 is an empty cell.\nThen B5 is a numbered cell, since every room needs at least one number.\nNow B1 and B5 can no longer connect. So A5 is a numbered cell.",
      set: [[20,1]] },
    // 13
    { hint: "Suppose B5 is an empty cell.\nNow A4 and A5 touch across a room border and have the same number. So B5 is a numbered cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
