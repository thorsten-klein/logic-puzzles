// Cocktail Lamp, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwMjAyMDIwNTA0MDAwNzA3MDIwNTA4MDgwNzA3MDYwNTA4MDgwNjA2MDYwNTAxMDEwMTA2MDYwNTAxMDEwMTAxMDMwMyIsIm4iOiItMSw1LC0xLDEsMSwyLDUsMiwzIn19',
  steps: [
    // 1
    { hint: "Suppose D3 is a shaded cell.\nThen E3 and D4 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at E3: This room already has its 5 shaded cells.\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 2
    { hint: "Suppose C5 is a shaded cell.\nThen C4 and D5 are white cells, since cells next to each other across a room border are never both shaded.\nNow a rule is broken at E3: This room already has its 5 shaded cells.\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 3
    { hint: "Suppose E3 is a white cell.\nThen C4, D4, E4, D5 and E5 are shaded cells, since the room at E3 needs 5 shaded cells.\nNow a rule is broken at D4, E4, D5 and E5: No 2×2 block may be all shaded.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 6
    { hint: "Suppose C4 is a white cell.\nThen D4, E4, D5 and E5 are shaded cells, since the room at E3 needs 5 shaded cells.\nNow a rule is broken at D4, E4, D5 and E5: No 2×2 block may be all shaded.\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[14,2]] },
    // 8
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[19,2]] },
    // 9
    { hint: "This room needs 2 shaded cells.",
      set: [[8,1],[9,1]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 11
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[3,2]] },
    // 12
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[7,2]] },
    // 13
    { hint: "This room needs 3 shaded cells.",
      set: [[12,1],[13,1],[18,1]] },
    // 14
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[6,2]] },
    // 15
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[24,2]] },
    // 16
    { hint: "This room needs 5 shaded cells.",
      set: [[25,1],[30,1],[31,1],[32,1],[33,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[27,2]] },
    // 18
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[34,2]] },
    // 19
    { hint: "This room needs 1 shaded cells.",
      set: [[35,1]] },
    // 20
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 21
    { hint: "This room needs 5 shaded cells.",
      set: [[21,1],[22,1],[28,1]] },
    // 22
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[23,2]] },
    // 23
    { hint: "This room needs 2 shaded cells.",
      set: [[5,1],[11,1]] },
    // 24
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[4,2]] },
    // 25
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a white cell, since the room at A1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 26
    { hint: "This room needs 1 shaded cells.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
