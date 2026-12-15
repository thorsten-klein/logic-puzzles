// Cocktail Lamp, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA4MDIwMjAyMDIwMjA4MDgwODAzMDMwMjAxMDEwODA1MDMwMjAxMDEwODA1MDMwMDA0MDQwODA3MDMwMDA0MDYwODAzMDMwMCIsIm4iOiIxLC0xLDcsLTEsLTEsMSwtMSwxLDAifX0',
  steps: [
    // 1
    { hint: "This room needs 7 shaded cells.",
      set: [[1,1],[2,1],[3,1],[4,1],[5,1],[11,1],[17,1]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[10,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[0,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[9,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[16,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[23,2]] },
    // 9
    { hint: "This room needs 1 shaded cells.",
      set: [[27,1]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[21,2]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[26,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[28,2]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[33,2]] },
    // 14
    { hint: "This room needs 1 shaded cells.",
      set: [[15,1]] },
    // 15
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 16
    { hint: "This room already has its 0 shaded cells.",
      set: [[6,2],[20,2],[32,2]] },
    // 17
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 18
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 20
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 21
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 22
    { hint: "Suppose B4 is a shaded cell.\nThen B5 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 23
    { hint: "Suppose B5 is a shaded cell.\nThen B6 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 24
    { hint: "Suppose A6 is a shaded cell.\nThen B6 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 25
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 26
    { hint: "Suppose F5 is a white cell.\nThen F6 is a shaded cell, since the room at F4 needs 1 shaded cells.\nThen E6 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
