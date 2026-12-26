// Cocktail Lamp, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA3MDYwODAyMDIwMjA2MDYwODA4MDIwMjA2MDQwODAwMDIwMDA0MDQwODAwMDAwMDAxMDEwMTAzMDMwMzAxMDUwNTAzMDMwMyIsIm4iOiI1LC0xLDMsMCwtMSwxLDIsLTEsMiJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 5 shaded cells.",
      set: [[15,1],[17,1],[21,1],[22,1],[23,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[9,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[11,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[20,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[27,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 10
    { hint: "This room already has its 0 shaded cells.",
      set: [[33,2],[34,2],[35,2]] },
    // 11
    { hint: "This room needs 2 shaded cells.",
      set: [[2,1],[8,1]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[1,2]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[3,2]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 15
    { hint: "This room needs 3 shaded cells.",
      set: [[4,1],[5,1],[10,1]] },
    // 16
    { hint: "This room needs 2 shaded cells.",
      set: [[6,1],[12,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[0,2]] },
    // 18
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 19
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 20
    { hint: "Suppose B4 is a white cell.\nNow C1 and A2 can no longer connect. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 21
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[25,2]] },
    // 22
    { hint: "Suppose C5 is a white cell.\nNow C1 and A2 can no longer connect. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 23
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[32,2]] },
    // 24
    { hint: "This room needs 1 shaded cells.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
