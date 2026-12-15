// Tairupeinto, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tairupeinto', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGFpcnVwZWludG8iLCJkIjp7Im4iOjUsInIiOiI1LDUsNSwzLDMiLCJjIjoiMywzLDUsNSw1IiwiZyI6IjA2MDYwNjAyMDEwNTA2MDYwMjA0MDUwNTA2MDIwNDAwMDAwNjA2MDQwMDAwMDYwNjAzIn19',
  steps: [
    // 1
    { hint: "Row 1 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[0,1],[1,1],[2,1],[3,1],[4,1]] },
    // 2
    { hint: "Row 2 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[5,1],[6,1],[7,1],[8,1],[9,1]] },
    // 3
    { hint: "Row 3 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[10,1],[11,1],[12,1],[13,1],[14,1]] },
    // 4
    { hint: "Column 1 already has its 3 shaded cells. The rest stay empty.",
      set: [[15,2],[20,2]] },
    // 5
    { hint: "Column 2 already has its 3 shaded cells. The rest stay empty.",
      set: [[16,2],[21,2]] },
    // 6
    { hint: "Row 4 needs 3 shaded cells. The open cells must all be shaded.",
      set: [[17,1],[18,1],[19,1]] },
    // 7
    { hint: "Row 5 needs 3 shaded cells. The open cells must all be shaded.",
      set: [[22,1],[23,1],[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
