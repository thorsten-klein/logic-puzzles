// Cocktail Lamp, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA0MDEwMTAzMDMwNDAxMDEwMzAzMDQwNDAxMDEwMjA0MDQwMDAwMDIwNTA1MDUwNTAyIiwibiI6IjIsLTEsMCwxLDUsMCJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[17,1],[18,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[12,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[16,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[22,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[23,2]] },
    // 8
    { hint: "This room already has its 0 shaded cells.",
      set: [[14,2],[24,2]] },
    // 9
    { hint: "This room needs 5 shaded cells.",
      set: [[0,1],[5,1],[10,1],[11,1],[15,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[1,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[20,2]] },
    // 13
    { hint: "This room already has its 0 shaded cells.",
      set: [[21,2]] },
    // 14
    { hint: "Suppose E1 is a shaded cell.\nThen D1, D2 and E2 are white cells, since the room at D1 already has its 1 shaded cells.\nNow A1 and E1 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 15
    { hint: "Suppose D2 is a shaded cell.\nThen C2 is a white cell, since cells next to each other across a room border are never both shaded.\nNow A1 and D2 can no longer connect. So D2 is a white cell.",
      set: [[8,2]] },
    // 16
    { hint: "Suppose D1 is a white cell.\nThen E2 is a shaded cell, since the room at D1 needs 1 shaded cells.\nNow A1 and E2 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 18
    { hint: "This room already has its 1 shaded cells.",
      set: [[9,2]] },
    // 19
    { hint: "Suppose C2 is a white cell.\nNow A1 and D1 can no longer connect. So C2 is a shaded cell.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
