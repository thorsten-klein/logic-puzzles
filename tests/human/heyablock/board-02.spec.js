// Heyablock, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMTAxMDEwMjAwMDEwMTAxMDIwMzAxMDEwMTA0MDMwNTA1MDUwNDA2MDUwNTA1MDciLCJuIjoiLTEsMSwtMSwtMSwtMSwxLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[20,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[24,1]] },
    // 3
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[15,2]] },
    // 4
    { hint: "Every room has at least one shaded cell.",
      set: [[10,1]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[5,2]] },
    // 6
    { hint: "Every room has at least one shaded cell.",
      set: [[0,1]] },
    // 7
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[1,2]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[11,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[19,2]] },
    // 10
    { hint: "Every room has at least one shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[9,2]] },
    // 12
    { hint: "Every room has at least one shaded cell.",
      set: [[4,1]] },
    // 13
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[3,2]] },
    // 14
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 15
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[21,2]] },
    // 16
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose B4 is a shaded cell.\nThen C4, D4 and C5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 18
    { hint: "Suppose C4 is a white cell.\nThen D4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 19
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[18,2],[22,2]] },
    // 20
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[12,2]] },
    // 21
    { hint: "Suppose C1 is a shaded cell.\nThen B2, C2 and D2 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow a rule is broken at A2, B2, C2, D2 and E2: A straight white line may not cross two room borders. This cell must be shaded to break it.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 22
    { hint: "Suppose B2 is a shaded cell.\nThen C2 and D2 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 23
    { hint: "Suppose C2 is a white cell.\nThen D2 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
