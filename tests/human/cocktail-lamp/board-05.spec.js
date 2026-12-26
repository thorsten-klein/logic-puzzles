// Cocktail Lamp, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA3MDEwMTAxMDYwNjA3MDEwMTA2MDYwMjA3MDEwMTA1MDUwMjA4MDgwODA1MDQwMjAwMDAwNDA0MDQwNDAwMDAwNDA0MDQwMyIsIm4iOiIyLC0xLDAsMSwxLC0xLDQsMywtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[11,2],[17,2],[23,2]] },
    // 2
    { hint: "This room needs 1 shaded cells.",
      set: [[35,1]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[34,2]] },
    // 5
    { hint: "This room needs 4 shaded cells.",
      set: [[4,1],[5,1],[9,1],[10,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[15,2]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[16,2]] },
    // 10
    { hint: "This room needs 3 shaded cells.",
      set: [[0,1],[6,1],[12,1]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[1,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose C3 is a white cell.\nNow A1 and E1 can no longer connect. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 16
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[20,2]] },
    // 17
    { hint: "Suppose C1 is a shaded cell.\nNow C1 and C3 can no longer connect inside their room. So C1 is a white cell.",
      set: [[2,2]] },
    // 18
    { hint: "Suppose B4 is a white cell.\nNow A1 and E1 can no longer connect. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 19
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[25,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow A1 and F6 can no longer connect. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "This room already has its 1 shaded cells.",
      set: [[22,2],[26,2],[27,2],[32,2],[33,2]] },
    // 22
    { hint: "Suppose D4 is a white cell.\nNow A1 and E5 can no longer connect. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 23
    { hint: "Suppose A5 is a white cell.\nThen A6 and B6 are shaded cells, since the room at A5 needs 2 shaded cells.\nNow A1 and A6 can no longer connect. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 24
    { hint: "Suppose A6 is a white cell.\nThen B6 is a shaded cell, since the room at A5 needs 2 shaded cells.\nNow A5 and B6 can no longer connect inside their room. So A6 is a shaded cell.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
