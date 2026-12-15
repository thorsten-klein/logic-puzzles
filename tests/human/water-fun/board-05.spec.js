// Water Fun, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('water-fun', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoid2F0ZXItZnVuIiwiZCI6eyJuIjoxMCwiciI6IjMsNywxLDEsMSw1LDMsOCw4LDYiLCJjIjoiNSwxLDEsNCw2LDQsNCw2LDYsNiIsImciOiIwbTBtMGowajBqMGowZTA1MDUwaTBtMDMwajBqMGowZTBlMGcwZzBpMG0wMzAwMDAwMDAwMG8wMjAyMDIwMzAzMDQwMDAwMGEwaDAyMDIwMjAzMDMwNDAwMGMwYzBjMGMwbjBuMDMwbDA2MDYwazBjMGMwbjBuMG4wbDBsMDYwNjBrMGswYzBjMGMwbjBsMGwwNzA4MDgwazBjMGIwYjA5MGwwNzA3MDgwMTAxMDEwYjBiMGIwZjBkMGQwZDAxMDEwMTAxMGIwYiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E9 is a dry cell.\nThen F9 and G9 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A9, B9, C9, D9, E9, F9, G9, H9, I9 and J9: Row 9 already has its 8 water cells. The rest stay dry.\nThat is not possible, so E9 must be a water cell.",
      set: [[84,1]] },
    // 2
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[85,1],[86,1],[94,1],[95,1],[96,1],[97,1]] },
    // 3
    { hint: "Suppose D10 is a water cell.\nThen B10 and C10 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A10, B10, C10, D10, E10, F10, G10, H10, I10 and J10: Row 10 already has its 6 water cells. The rest stay dry.\nThat is not possible, so D10 must be a dry cell.",
      set: [[93,2]] },
    // 4
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[91,2],[92,2]] },
    // 5
    { hint: "Suppose I10 is a dry cell.\nThen A10 and J10 are water cells, since row 10 needs 6 water cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so I10 must be a water cell.",
      set: [[98,1]] },
    // 6
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[99,1]] },
    // 7
    { hint: "Row 10 already has its 6 water cells. The rest stay dry.",
      set: [[90,2]] },
    // 8
    { hint: "Suppose D6 is a water cell.\nThen C6, C7 and D7 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8, C9 and C10: Column 3 already has its 1 water cell. The rest stay dry.\nThat is not possible, so D6 must be a dry cell.",
      set: [[53,2]] },
    // 9
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[52,2]] },
    // 10
    { hint: "Suppose A7 is a water cell.\nThen B7, A8, B8 and A9 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at B1, B2, B3, B4, B5, B6, B7, B8, B9 and B10: Column 2 already has its 1 water cell. The rest stay dry.\nThat is not possible, so A7 must be a dry cell.",
      set: [[60,2]] },
    // 11
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[51,2],[61,2]] },
    // 12
    { hint: "Suppose H6 is a dry cell.\nThen I5, J5, I6 and J6 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A6, B6, C6, D6, E6, F6, G6, H6, I6 and J6: Row 6 already has its 5 water cells. The rest stay dry.\nThat is not possible, so H6 must be a water cell.",
      set: [[57,1]] },
    // 13
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[58,1],[59,1],[69,1]] },
    // 14
    { hint: "Suppose G7 is a water cell.\nThen H7, I7 and G8 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7 and J7: Row 7 already has its 3 water cells. The rest stay dry.\nThat is not possible, so G7 must be a dry cell.",
      set: [[66,2]] },
    // 15
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[44,2],[45,2],[46,2],[47,2],[55,2],[56,2],[67,2],[68,2]] },
    // 16
    { hint: "Row 6 needs 5 water cells. The open cells must all be filled.",
      set: [[50,1],[54,1]] },
    // 17
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[64,1],[65,1],[75,1]] },
    // 18
    { hint: "Row 7 already has its 3 water cells. The rest stay dry.",
      set: [[62,2],[63,2]] },
    // 19
    { hint: "Column 6 already has its 4 water cells. The rest stay dry.",
      set: [[5,2],[15,2],[25,2],[35,2]] },
    // 20
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[22,2],[23,2],[24,2]] },
    // 21
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[6,2],[16,2]] },
    // 22
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[2,2],[3,2],[4,2]] },
    // 23
    { hint: "Suppose B2 is a water cell.\nThen B1, B3, B4, B5, B8 and B9 are dry cells, since column 2 already has its 1 water cell. The rest stay dry.\nNow a rule is broken.\nThat is not possible, so B2 must be a dry cell.",
      set: [[11,2]] },
    // 24
    { hint: "Row 2 needs 7 water cells. The open cells must all be filled.",
      set: [[10,1],[12,1],[13,1],[14,1],[17,1],[18,1],[19,1]] },
    // 25
    { hint: "Column 3 already has its 1 water cell. The rest stay dry.",
      set: [[32,2],[42,2],[72,2],[82,2]] },
    // 26
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[81,2]] },
    // 27
    { hint: "Row 9 needs 8 water cells. The open cells must all be filled.",
      set: [[80,1],[83,1],[87,1],[88,1],[89,1]] },
    // 28
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[20,1]] },
    // 29
    { hint: "Row 3 already has its 1 water cell. The rest stay dry.",
      set: [[21,2],[26,2],[27,2],[28,2],[29,2]] },
    // 30
    { hint: "Column 7 needs 4 water cells. The open cells must all be filled.",
      set: [[36,1],[76,1]] },
    // 31
    { hint: "Row 4 already has its 1 water cell. The rest stay dry.",
      set: [[30,2],[31,2],[33,2],[34,2],[37,2],[38,2],[39,2]] },
    // 32
    { hint: "Column 4 needs 4 water cells. The open cells must all be filled.",
      set: [[43,1],[73,1]] },
    // 33
    { hint: "Row 5 already has its 1 water cell. The rest stay dry.",
      set: [[40,2],[41,2],[48,2],[49,2]] },
    // 34
    { hint: "Column 5 needs 6 water cells. The open cells must all be filled.",
      set: [[74,1]] },
    // 35
    { hint: "Column 8 needs 6 water cells. The open cells must all be filled.",
      set: [[7,1],[77,1]] },
    // 36
    { hint: "Column 9 needs 6 water cells. The open cells must all be filled.",
      set: [[8,1],[78,1]] },
    // 37
    { hint: "Suppose A1 is a water cell.\nThen B1 and J1 are dry cells, since row 1 already has its 3 water cells. The rest stay dry.\nThen A8 is a dry cell, since column 1 already has its 5 water cells. The rest stay dry.\nThen B8 is a water cell, since column 2 needs 1 water cell. The open cells must all be filled.\nThen J8 is a water cell, since column 10 needs 6 water cells. The open cells must all be filled.\nNow a rule is broken.\nThat is not possible, so A1 must be a dry cell.",
      set: [[0,2]] },
    // 38
    { hint: "Column 1 needs 5 water cells. The open cells must all be filled.",
      set: [[70,1]] },
    // 39
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[71,1]] },
    // 40
    { hint: "Row 8 already has its 8 water cells. The rest stay dry.",
      set: [[79,2]] },
    // 41
    { hint: "Column 2 already has its 1 water cell. The rest stay dry.",
      set: [[1,2]] },
    // 42
    { hint: "Row 1 needs 3 water cells. The open cells must all be filled.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
