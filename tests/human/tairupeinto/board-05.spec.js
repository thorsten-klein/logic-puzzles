// Tairupeinto, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tairupeinto', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoidGFpcnVwZWludG8iLCJkIjp7Im4iOjEwLCJyIjoiNiw1LDMsNCwzLDUsNyw3LDcsNCIsImMiOiI4LDEwLDgsNCw1LDQsNiw1LDEsMCIsImciOiIwNTA1MDUwNTA1MDEwNjA2MDYwNjBwMHAwYjA5MDUwMTBxMHEwODA4MGswazAyMDkwOTA5MHMwODA4MDgwNzA3MGMwOTA5MDkwcjByMDgwODBvMDcwYzBjMGMwMzAwMHIwODBpMG8wbDBsMGMwYzBlMG4wbjA0MGkwbDBsMGwwbDBhMGUwbjBuMGQwZDBsMGwwbDBsMGEwZTBtMG0wZDBmMGwwbDBsMGwwYTBhMGEwaDBoMGgwbDBsMGwwZzBnMGcwajBoMGgwaCJ9fQ',
  steps: [
    // 1
    { hint: "Column 2 needs 10 shaded cells. The open cells must all be shaded.",
      set: [[1,1],[11,1],[21,1],[31,1],[41,1],[51,1],[61,1],[71,1],[81,1],[91,1]] },
    // 2
    { hint: "Column 10 has no shaded cells.",
      set: [[9,2],[19,2],[29,2],[39,2],[49,2],[59,2],[69,2],[79,2],[89,2],[99,2]] },
    // 3
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[0,1],[2,1],[3,1],[4,1],[14,1]] },
    // 4
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[6,2],[7,2],[8,2]] },
    // 5
    { hint: "Row 1 needs 6 shaded cells. The open cells must all be shaded.",
      set: [[5,1]] },
    // 6
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[15,1]] },
    // 7
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[30,1]] },
    // 8
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[18,2],[27,2],[28,2],[38,2],[48,2]] },
    // 9
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[68,2],[78,2]] },
    // 10
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[87,2],[88,2],[97,2],[98,2]] },
    // 11
    { hint: "Row 9 needs 7 shaded cells. The open cells must all be shaded.",
      set: [[80,1],[82,1],[83,1],[84,1],[85,1],[86,1]] },
    // 12
    { hint: "Column 9 needs 1 shaded cell. The open cells must all be shaded.",
      set: [[58,1]] },
    // 13
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[64,1],[74,1]] },
    // 14
    { hint: "Column 5 already has its 5 shaded cells. The rest stay empty.",
      set: [[24,2],[34,2],[44,2],[54,2],[94,2]] },
    // 15
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[13,2],[23,2],[25,2],[33,2],[35,2]] },
    // 16
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[32,2],[42,2],[43,2],[53,2]] },
    // 17
    { hint: "Row 4 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[36,1],[37,1]] },
    // 18
    { hint: "Column 3 needs 8 shaded cells. The open cells must all be shaded.",
      set: [[12,1],[22,1],[52,1],[62,1],[72,1],[92,1]] },
    // 19
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[93,2],[95,2]] },
    // 20
    { hint: "Row 10 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[90,1],[96,1]] },
    // 21
    { hint: "Column 4 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[63,1],[73,1]] },
    // 22
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[20,1]] },
    // 23
    { hint: "Row 3 already has its 3 shaded cells. The rest stay empty.",
      set: [[26,2]] },
    // 24
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[60,1],[70,1]] },
    // 25
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[10,1]] },
    // 26
    { hint: "Row 2 already has its 5 shaded cells. The rest stay empty.",
      set: [[16,2],[17,2]] },
    // 27
    { hint: "Column 1 already has its 8 shaded cells. The rest stay empty.",
      set: [[40,2],[50,2]] },
    // 28
    { hint: "Column 8 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[47,1],[57,1],[67,1],[77,1]] },
    // 29
    { hint: "A tile is either fully shaded or empty. This tile is shaded.",
      set: [[76,1]] },
    // 30
    { hint: "Row 8 already has its 7 shaded cells. The rest stay empty.",
      set: [[75,2]] },
    // 31
    { hint: "A tile is either fully shaded or empty. This tile is empty.",
      set: [[55,2],[65,2]] },
    // 32
    { hint: "Row 6 needs 5 shaded cells. The open cells must all be shaded.",
      set: [[56,1]] },
    // 33
    { hint: "Row 7 needs 7 shaded cells. The open cells must all be shaded.",
      set: [[66,1]] },
    // 34
    { hint: "Column 6 needs 4 shaded cells. The open cells must all be shaded.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
