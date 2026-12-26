// Heyablock, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMTAxMDIwMDAxMDEwMjAwMDEwMTAzMDQwMTAxMDMiLCJuIjoiLTEsLTEsMiwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[3,1],[7,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[12,1]] },
    // 3
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[2,2]] },
    // 4
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[6,2]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[11,2]] },
    // 6
    { hint: "Every room has at least one shaded cell.",
      set: [[15,1]] },
    // 7
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[8,2]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[14,2]] },
    // 10
    { hint: "Suppose C3 is a shaded cell.\nNow A1 and D3 can no longer connect. So C3 is a white cell.",
      set: [[10,2]] },
    // 11
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[9,1]] },
    // 12
    { hint: "Suppose A2 is a shaded cell.\nNow A1 and A3 can no longer connect. So A2 is a white cell.",
      set: [[4,2]] },
    // 13
    { hint: "Every room has at least one shaded cell.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
