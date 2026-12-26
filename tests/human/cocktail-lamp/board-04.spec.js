// Cocktail Lamp, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMDQwNDA1MDUwMzA0MDQwNDA1MDMwMzA0MDEwMTA1MDcwNzA0MDYwMTAxMDcwNzA4MDgwODAxMDcwNzAyMDgwODAxMDEwMSIsIm4iOiItMSw4LDAsLTEsMCwwLC0xLDMsMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 8 shaded cells.",
      set: [[13,1],[14,1],[20,1],[21,1],[27,1],[33,1],[34,1],[35,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[12,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[22,2]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[32,2]] },
    // 12
    { hint: "This room already has its 0 shaded cells.",
      set: [[30,2]] },
    // 13
    { hint: "This room already has its 0 shaded cells.",
      set: [[1,2],[2,2],[6,2],[18,2]] },
    // 14
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[9,2]] },
    // 15
    { hint: "This room needs 3 shaded cells.",
      set: [[16,1],[17,1],[23,1]] },
    // 16
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[11,2]] },
    // 18
    { hint: "Suppose A1 is a shaded cell.\nNow A1 and B3 can no longer connect. So A1 is a white cell.",
      set: [[0,2]] },
    // 19
    { hint: "Suppose F1 is a shaded cell.\nNow F1 and B3 can no longer connect. So F1 is a white cell.",
      set: [[5,2]] },
    // 20
    { hint: "Suppose A5 is a shaded cell.\nThen B5 and B6 are white cells, since the room at A5 already has its 1 shaded cells.\nNow B3 and A5 can no longer connect. So A5 is a white cell.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose B5 is a white cell.\nThen B6 is a shaded cell, since the room at A5 needs 1 shaded cells.\nNow B3 and B6 can no longer connect. So B5 is a shaded cell.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
