// Heyablock, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDAxMDIwMjAwMDAwMTAyMDIwMDAwMDEwMzA0MDUwNTAxMDMwNDA1MDUwNjA2MDYiLCJuIjoiLTEsLTEsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose E2 is a shaded cell.\nThen E3 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen E4 is a shaded cell, since every room has at least one shaded cell.\nThen D4 and E5 are white cells, since shaded cells of different rooms may not touch by a side.\nThen D3 is a shaded cell, since every room has at least one shaded cell.\nThen D2 and C3 are white cells, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 2
    { hint: "Suppose E5 is a shaded cell.\nThen E4 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen E3 is a shaded cell, since every room has at least one shaded cell.\nThen D3 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen D4 is a shaded cell, since every room has at least one shaded cell.\nThen C4 and D5 are white cells, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 3
    { hint: "Suppose D5 is a shaded cell.\nThen D4 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen D3 is a shaded cell, since every room has at least one shaded cell.\nThen D2, C3 and E3 are white cells, since shaded cells of different rooms may not touch by a side.\nThen E4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 4
    { hint: "Every room has at least one shaded cell.",
      set: [[22,1]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[17,2]] },
    // 6
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[21,2]] },
    // 7
    { hint: "Suppose D3 is a white cell.\nThen D4 is a shaded cell, since every room has at least one shaded cell.\nThen E4 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[8,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[12,2]] },
    // 10
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[14,2]] },
    // 11
    { hint: "Every room has at least one shaded cell.",
      set: [[19,1]] },
    // 12
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[18,2]] },
    // 13
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[16,1]] },
    // 14
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[11,2]] },
    // 15
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 17
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 18
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen C2 is a shaded cell, since every room has at least one shaded cell.\nThen B2 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 19
    { hint: "Suppose C1 is a white cell.\nThen C2 is a shaded cell, since every room has at least one shaded cell.\nThen B2 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen D1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 20
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[3,2]] },
    // 21
    { hint: "Every room has at least one shaded cell.",
      set: [[4,1]] },
    // 22
    { hint: "Suppose B2 is a white cell.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
