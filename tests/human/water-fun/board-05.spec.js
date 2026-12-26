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
    { hint: "Suppose C1 is a water cell.\nThen D1, E1, F1, C2, D2 and E2 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at C1, D1, E1 and F1: Row 1 already has its 3 water cells. The rest stay dry. So C1 is a dry cell.",
      set: [[2,2]] },
    // 2
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[3,2],[4,2],[5,2]] },
    // 3
    { hint: "Suppose B2 is a water cell.\nThen B3, A4, B4, A5, B5 and A6 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at B2, B3, B4 and B5: Column 2 already has its 1 water cell. The rest stay dry. So B2 is a dry cell.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose C2 is a dry cell.\nThen D2 and E2 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A2, B2, C2, D2, E2, F2, G2, H2, I2 and J2: Row 2 needs 7 water cells. The open cells must all be filled. So C2 is a water cell.",
      set: [[12,1]] },
    // 5
    { hint: "Column 3 already has its 1 water cell. The rest stay dry.",
      set: [[22,2],[32,2],[42,2],[52,2],[62,2],[72,2],[82,2],[92,2]] },
    // 6
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[23,2],[24,2],[25,2]] },
    // 7
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[53,2],[63,2]] },
    // 8
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[81,2]] },
    // 9
    { hint: "Row 9 needs 8 water cells. The open cells must all be filled.",
      set: [[80,1],[83,1],[84,1],[85,1],[86,1],[87,1],[88,1],[89,1]] },
    // 10
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[94,1],[95,1],[96,1],[97,1]] },
    // 11
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[98,1],[99,1]] },
    // 12
    { hint: "Row 10 already has its 6 water cells. The rest stay dry.",
      set: [[90,2],[91,2],[93,2]] },
    // 13
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[13,1],[14,1]] },
    // 14
    { hint: "Suppose B3 is a water cell.\nThen A4, B4, A5, B5 and A6 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at B3, B4 and B5: Column 2 already has its 1 water cell. The rest stay dry. So B3 is a dry cell.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose H3 is a water cell.\nThen I3, J3, H4, I4 and J4 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at H3, I3 and J3: Row 3 already has its 1 water cell. The rest stay dry. So H3 is a dry cell.",
      set: [[27,2]] },
    // 16
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[28,2],[29,2]] },
    // 17
    { hint: "Suppose A4 is a water cell.\nThen B4, A5, B5 and A6 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A4 and B4: Row 4 already has its 1 water cell. The rest stay dry. So A4 is a dry cell.",
      set: [[30,2]] },
    // 18
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[31,2]] },
    // 19
    { hint: "Suppose D4 is a water cell.\nThen E4 and D5 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at D4 and E4: Row 4 already has its 1 water cell. The rest stay dry. So D4 is a dry cell.",
      set: [[33,2]] },
    // 20
    { hint: "Column 4 needs 4 water cells. The open cells must all be filled.",
      set: [[43,1],[73,1]] },
    // 21
    { hint: "Row 5 already has its 1 water cell. The rest stay dry.",
      set: [[40,2],[41,2],[44,2],[45,2],[46,2],[47,2],[48,2],[49,2]] },
    // 22
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[34,2]] },
    // 23
    { hint: "Column 5 needs 6 water cells. The open cells must all be filled.",
      set: [[54,1],[64,1],[74,1]] },
    // 24
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[65,1],[75,1]] },
    // 25
    { hint: "Column 6 already has its 4 water cells. The rest stay dry.",
      set: [[15,2],[35,2],[55,2]] },
    // 26
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[56,2]] },
    // 27
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[6,2],[16,2]] },
    // 28
    { hint: "Row 2 needs 7 water cells. The open cells must all be filled.",
      set: [[10,1],[17,1],[18,1],[19,1]] },
    // 29
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[20,1]] },
    // 30
    { hint: "Row 3 already has its 1 water cell. The rest stay dry.",
      set: [[26,2]] },
    // 31
    { hint: "Suppose H4 is a water cell.\nThen I4 and J4 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at H4, I4 and J4: Row 4 already has its 1 water cell. The rest stay dry. So H4 is a dry cell.",
      set: [[37,2]] },
    // 32
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[38,2],[39,2]] },
    // 33
    { hint: "Row 4 needs 1 water cell. The open cells must all be filled.",
      set: [[36,1]] },
    // 34
    { hint: "Suppose B6 is a water cell.\nThen A7, B7, A8 and B8 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at B6, B7 and B8: Column 2 already has its 1 water cell. The rest stay dry. So B6 is a dry cell.",
      set: [[51,2]] },
    // 35
    { hint: "Row 6 needs 5 water cells. The open cells must all be filled.",
      set: [[50,1],[57,1],[58,1],[59,1]] },
    // 36
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[69,1]] },
    // 37
    { hint: "Row 7 already has its 3 water cells. The rest stay dry.",
      set: [[60,2],[61,2],[66,2],[67,2],[68,2]] },
    // 38
    { hint: "Column 7 needs 4 water cells. The open cells must all be filled.",
      set: [[76,1]] },
    // 39
    { hint: "Column 8 needs 6 water cells. The open cells must all be filled.",
      set: [[7,1],[77,1]] },
    // 40
    { hint: "Column 9 needs 6 water cells. The open cells must all be filled.",
      set: [[8,1],[78,1]] },
    // 41
    { hint: "Suppose A1 is a water cell.\nThen B1 is a water cell, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A1, B1, H1 and I1: Row 1 already has its 3 water cells. The rest stay dry. So A1 is a dry cell.",
      set: [[0,2]] },
    // 42
    { hint: "Column 1 needs 5 water cells. The open cells must all be filled.",
      set: [[70,1]] },
    // 43
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[71,1]] },
    // 44
    { hint: "Row 8 already has its 8 water cells. The rest stay dry.",
      set: [[79,2]] },
    // 45
    { hint: "Column 2 already has its 1 water cell. The rest stay dry.",
      set: [[1,2]] },
    // 46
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
