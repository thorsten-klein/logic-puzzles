// Heyablock, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMDAxMDIwMDAwMDEwMjAwMDAwMTAyMDMwMzAxMDQiLCJuIjoiLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[15,1]] },
    // 2
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[11,2]] },
    // 3
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[14,2]] },
    // 4
    { hint: "Suppose B4 is a shaded cell.\nThen B3 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen C3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[13,2]] },
    // 5
    { hint: "Every room has at least one shaded cell.",
      set: [[12,1]] },
    // 6
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[8,2]] },
    // 7
    { hint: "Suppose C1 is a shaded cell.\nThen B1 and D1 are white cells, since shaded cells of different rooms may not touch by a side.\nThen D2 is a shaded cell, since every room has at least one shaded cell.\nThen C2 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 8
    { hint: "Suppose D2 is a shaded cell.\nThen C2 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen C3 is a shaded cell, since every room has at least one shaded cell.\nThen B3 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[7,2]] },
    // 9
    { hint: "Every room has at least one shaded cell.",
      set: [[3,1]] },
    // 10
    { hint: "Suppose B3 is a shaded cell.\nThen C3 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen C2 is a shaded cell, since every room has at least one shaded cell.\nThen B2 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[9,2]] },
    // 11
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[10,1]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
