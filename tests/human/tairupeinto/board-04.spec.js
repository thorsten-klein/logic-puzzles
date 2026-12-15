// Tairupeinto, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tairupeinto', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGFpcnVwZWludG8iLCJkIjp7Im4iOjksInIiOiI5LDgsNiw0LDEsNSw1LDcsNCIsImMiOiI0LDgsOCw3LDQsMyw0LDUsNiIsImciOiIwMDAwMDAwaTBpMDQwNDAyMDIwaTAwMDAwaTBpMGkwNDBmMDIwaTBpMGkwaTBpMDMwYTBmMGgwaTBpMGkwaTAzMDMwbTBtMG0wNTBnMGcwaTAzMDMwazBtMG0wNTA4MDgwODA2MGswazBlMGwwNTBqMGowajA2MDYwazBkMGwwNTBqMGowMTA3MDcwOTA5MDkwNTBqMGowMTBiMGIwYjA5MGMifX0',
  steps: [
    // 1
    { hint: "Row 1 needs 9 shaded cells. The open cells must all be shaded.",
      set: [[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1]] },
    // 2
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[10,1],[11,1]] },
    // 3
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[17,1]] },
    // 4
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[15,1]] },
    // 5
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[9,1],[12,1],[13,1],[14,1],[18,1],[19,1],[20,1],[21,1],[22,1],[27,1],[28,1],[29,1],[30,1],[39,1]] },
    // 6
    { hint: "Row 2 already has its 8 shaded cells. The rest stay empty.",
      set: [[16,2]] },
    // 7
    { hint: "Row 4 already has its 4 shaded cells. The rest stay empty.",
      set: [[31,2],[32,2],[33,2],[34,2],[35,2]] },
    // 8
    { hint: "Row 5 already has its 1 shaded cell. The rest stay empty.",
      set: [[36,2],[37,2],[38,2],[40,2],[41,2],[42,2],[43,2],[44,2]] },
    // 9
    { hint: "Column 1 already has its 4 shaded cells. The rest stay empty.",
      set: [[45,2],[54,2],[63,2],[72,2]] },
    // 10
    { hint: "Column 2 needs 8 shaded cells. The open cells must all be shaded.",
      set: [[46,1],[55,1],[64,1],[73,1]] },
    // 11
    { hint: "Column 3 needs 8 shaded cells. The open cells must all be shaded.",
      set: [[47,1],[56,1],[65,1],[74,1]] },
    // 12
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[23,2]] },
    // 13
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[48,1]] },
    // 14
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[25,2]] },
    // 15
    { hint: "Column 8 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[52,1],[61,1],[70,1],[79,1]] },
    // 16
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[69,1],[71,1]] },
    // 17
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[57,1]] },
    // 18
    { hint: "Column 4 already has its 7 shaded cells. The rest stay empty.",
      set: [[66,2],[75,2]] },
    // 19
    { hint: "Row 8 needs 7 shaded cells. The open cells must all be shaded.",
      set: [[67,1],[68,1]] },
    // 20
    { hint: "Column 5 already has its 4 shaded cells. The rest stay empty.",
      set: [[49,2],[58,2],[76,2]] },
    // 21
    { hint: "Column 6 already has its 3 shaded cells. The rest stay empty.",
      set: [[50,2],[59,2],[77,2]] },
    // 22
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[78,2]] },
    // 23
    { hint: "Row 9 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[80,1]] },
    // 24
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[51,2],[60,2]] },
    // 25
    { hint: "Row 6 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[53,1]] },
    // 26
    { hint: "Row 7 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[62,1]] },
    // 27
    { hint: "Column 7 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
