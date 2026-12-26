// Tairupeinto, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tairupeinto', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGFpcnVwZWludG8iLCJkIjp7Im4iOjgsInIiOiI0LDMsMSwzLDQsNCw1LDUiLCJjIjoiNiwzLDAsMiw0LDQsNSw1IiwiZyI6IjAzMDMwZzA0MDQwaDBhMGEwMzAzMGcwNDBoMGgwaDBhMGIwMzBnMGcwZzBoMGgwZTBiMGIwZzBnMDUwMDAwMDAwMTBiMGcwZzA1MDAwMjAyMDEwYzA5MDkwZjA4MDIwMjBkMDcwOTA5MGYwNjA2MDYwZDA3MDkwOTBmMDYwNjA2In19',
  steps: [
    // 1
    { hint: "Column 3 has no shaded cells.",
      set: [[2,2],[10,2],[18,2],[26,2],[34,2],[42,2],[50,2],[58,2]] },
    // 2
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[43,2],[51,2],[59,2]] },
    // 3
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[19,2],[20,2],[27,2],[35,2]] },
    // 4
    { hint: "Column 4 needs 2 shaded cells. The open cells must all be shaded.",
      set: [[3,1],[11,1]] },
    // 5
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[4,1]] },
    // 6
    { hint: "Suppose F1 is a shaded cell.\nThen E2, F2, G2, F3 and G3 are shaded cells, since a tile is either fully shaded or empty. This tile is shaded.\nNow a rule is broken at D2, E2, F2 and G2: Row 2 already has its 3 shaded cells. The rest stay empty. So F1 is an empty cell.",
      set: [[5,2]] },
    // 7
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[12,2],[13,2],[14,2],[21,2],[22,2]] },
    // 8
    { hint: "Suppose A1 is an empty cell.\nThen B1, A2, B2 and B3 are empty cells, since a tile is either fully shaded or empty. This tile is empty.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2 and H2: Row 2 needs 3 shaded cells. The open cells must all be shaded. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 9
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[1,1],[8,1],[9,1],[17,1]] },
    // 10
    { hint: "Row 1 already has its 4 shaded cells. The rest stay empty.",
      set: [[6,2],[7,2]] },
    // 11
    { hint: "Row 2 already has its 3 shaded cells. The rest stay empty.",
      set: [[15,2]] },
    // 12
    { hint: "Row 3 already has its 1 shaded cell. The rest stay empty.",
      set: [[16,2],[23,2]] },
    // 13
    { hint: "Column 2 already has its 3 shaded cells. The rest stay empty.",
      set: [[25,2],[33,2],[41,2],[49,2],[57,2]] },
    // 14
    { hint: "Row 7 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[48,1],[52,1],[53,1],[54,1],[55,1]] },
    // 15
    { hint: "Row 8 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[56,1],[60,1],[61,1],[62,1],[63,1]] },
    // 16
    { hint: "Column 7 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[30,1],[38,1],[46,1]] },
    // 17
    { hint: "Column 8 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[31,1],[39,1],[47,1]] },
    // 18
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[29,1],[37,1]] },
    // 19
    { hint: "Row 4 already has its 3 shaded cells. The rest stay empty.",
      set: [[24,2],[28,2]] },
    // 20
    { hint: "Column 1 needs 6 shaded cells. The open cells must all be shaded.",
      set: [[32,1],[40,1]] },
    // 21
    { hint: "Row 5 already has its 4 shaded cells. The rest stay empty.",
      set: [[36,2]] },
    // 22
    { hint: "Column 5 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
