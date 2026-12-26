// Nanro, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanro', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmFucm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIwNTA1MDQwNDA0MDIwNTA1MDUwNDA3MDIwMTAzMDUwNzA3MDIwMTAzMDcwNzA3MDcwMTAwMDAwMDA3MDcwNjA2MDYwNjA2MDYiLCJuIjoiMDAwMDIwMDAxMDYwMTAwMDAxMDAwMDAwMDAxMDAwMDAwMDA2In19',
  steps: [
    // 1
    { hint: "This room already has its 1 numbered cells.",
      set: [[25,2],[27,2]] },
    // 2
    { hint: "This room already has its 1 numbered cells.",
      set: [[18,2],[24,2]] },
    // 3
    { hint: "This room already has its 1 numbered cells.",
      set: [[5,2],[11,2]] },
    // 4
    { hint: "This room already has its 1 numbered cells.",
      set: [[0,2],[1,2],[6,2],[7,2],[14,2]] },
    // 5
    { hint: "This room needs 6 numbered cells.",
      set: [[30,1],[31,1],[32,1],[33,1],[34,1]] },
    // 6
    { hint: "Both rooms hold 6s. Equal numbers may not touch across a room border.",
      set: [[28,2]] },
    // 7
    { hint: "Both rooms hold 6s. Equal numbers may not touch across a room border.",
      set: [[29,2]] },
    // 8
    { hint: "Suppose B3 is an empty cell.\nNow E1 and A3 can no longer connect. So B3 is a numbered cell.",
      set: [[13,1]] },
    // 9
    { hint: "Suppose B4 is an empty cell.\nNow A3 and B3 touch across a room border and have the same number. So B4 is a numbered cell.",
      set: [[19,1]] },
    // 10
    { hint: "Suppose C4 is an empty cell.\nNow E1 and A3 can no longer connect. So C4 is a numbered cell.",
      set: [[20,1]] },
    // 11
    { hint: "Suppose D4 is an empty cell.\nNow E1 and A3 can no longer connect. So D4 is a numbered cell.",
      set: [[21,1]] },
    // 12
    { hint: "Suppose C1 is a numbered cell.\nThen D1 and D2 are empty cells, since the room at E1 already has its 2 numbered cells.\nNow C1 and E1 can no longer connect. So C1 is an empty cell.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose D2 is an empty cell.\nNow E1 and C2 can no longer connect. So D2 is a numbered cell.",
      set: [[9,1]] },
    // 14
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[3,2]] },
    // 15
    { hint: "Suppose D3 is an empty cell.\nThen E3, E4 and F4 are numbered cells, since the room at E2 needs 6 numbered cells.\nNow a rule is broken at E3, F3, E4 and F4: Numbered cells never fill a 2×2 block. So D3 is a numbered cell.",
      set: [[15,1]] },
    // 16
    { hint: "Numbered cells never fill a 2×2 block.",
      set: [[16,2]] },
    // 17
    { hint: "This room needs 6 numbered cells.",
      set: [[22,1],[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
