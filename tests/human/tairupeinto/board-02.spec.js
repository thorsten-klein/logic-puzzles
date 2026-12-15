// Tairupeinto, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tairupeinto', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGFpcnVwZWludG8iLCJkIjp7Im4iOjYsInIiOiI2LDYsMiwyLDEsMCIsImMiOiIyLDIsMiwyLDQsNSIsImciOiIwNzA1MDUwODA4MDEwNzA3MDcwNzA3MDEwMDAwMDAwNjA3MDMwMDA0MDQwNDAzMDMwMjAyMDQwNDA0MDMwMjAyMDQwNDA0MDkifX0',
  steps: [
    // 1
    { hint: "Row 1 needs 6 shaded cells. The open cells must all be shaded.",
      set: [[0,1],[1,1],[2,1],[3,1],[4,1],[5,1]] },
    // 2
    { hint: "Row 2 needs 6 shaded cells. The open cells must all be shaded.",
      set: [[6,1],[7,1],[8,1],[9,1],[10,1],[11,1]] },
    // 3
    { hint: "Row 6 has no shaded cells.",
      set: [[30,2],[31,2],[32,2],[33,2],[34,2],[35,2]] },
    // 4
    { hint: "Column 1 already has its 2 shaded cells. The rest stay empty.",
      set: [[12,2],[18,2],[24,2]] },
    // 5
    { hint: "Column 2 already has its 2 shaded cells. The rest stay empty.",
      set: [[13,2],[19,2],[25,2]] },
    // 6
    { hint: "Column 3 already has its 2 shaded cells. The rest stay empty.",
      set: [[14,2],[20,2],[26,2]] },
    // 7
    { hint: "Column 4 already has its 2 shaded cells. The rest stay empty.",
      set: [[15,2],[21,2],[27,2]] },
    // 8
    { hint: "Row 3 needs 2 shaded cells. The open cells must all be shaded.",
      set: [[16,1],[17,1]] },
    // 9
    { hint: "Row 4 needs 2 shaded cells. The open cells must all be shaded.",
      set: [[22,1],[23,1]] },
    // 10
    { hint: "Column 5 already has its 4 shaded cells. The rest stay empty.",
      set: [[28,2]] },
    // 11
    { hint: "Row 5 needs 1 shaded cell. The open cells must all be shaded.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
