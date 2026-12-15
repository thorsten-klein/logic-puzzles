// Cocktail Lamp, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDEwMTAyMDQwMzAzMDMwMzA0MDMwMzAzMDMwMzAzMDMwNTAzMDAwNTA1MDUwNTAwIiwibiI6IjIsLTEsMSwtMSwtMSwzIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[19,1],[24,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[18,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[23,2]] },
    // 5
    { hint: "This room needs 1 shaded cells.",
      set: [[3,1]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[4,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 10
    { hint: "Suppose B4 is a shaded cell.\nThen C4 and B5 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at C4: This room already has its 3 shaded cells.\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 11
    { hint: "Suppose C4 is a white cell.\nThen A5, B5 and C5 are shaded cells, since the room at C4 needs 3 shaded cells.\nThen A4 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[12,2]] },
    // 13
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 15
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 16
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 17
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 18
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 19
    { hint: "Suppose B1 is a shaded cell.\nThen B2 is a white cell, since cells next to each other across a room border are never both shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 20
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 21
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since cells next to each other across a room border are never both shaded.\nThen B5 and C5 are shaded cells, since the room at C4 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nThen A5 and C5 are shaded cells, since the room at C4 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 23
    { hint: "Suppose A5 is a shaded cell.\nThen C5 is a white cell, since the room at C4 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 24
    { hint: "This room needs 3 shaded cells.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
