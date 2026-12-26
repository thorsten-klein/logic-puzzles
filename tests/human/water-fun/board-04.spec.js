// Water Fun, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('water-fun', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoid2F0ZXItZnVuIiwiZCI6eyJuIjo5LCJyIjoiMSw0LDIsNyw1LDYsMSw0LDciLCJjIjoiMywzLDIsNCwzLDQsNiw1LDciLCJnIjoiMGQwajBqMGowaTBpMGkwaTAxMGQwaDBoMGowaTBpMDMwMTAxMGgwaDBoMGgwODA4MDgwYjAxMDUwNTA1MDIwODA4MGIwYjAxMGYwNzA3MDIwMjBjMGMwYzBlMGYwZjA3MDcwMjBjMGMwNjBlMDkwOTBnMGcwYTBhMDAwMDBlMDkwOTBnMGcwZzBhMGUwZTBlMDkwOTA5MDkwOTBhMGEwNDA0In19',
  steps: [
    // 1
    { hint: "Suppose B1 is a water cell.\nThen C1, D1 and D2 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at B1, C1 and D1: Row 1 already has its 1 water cell. The rest stay dry. So B1 is a dry cell.",
      set: [[1,2]] },
    // 2
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[2,2],[3,2]] },
    // 3
    { hint: "Suppose E1 is a water cell.\nThen F1, G1, H1, E2 and F2 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at E1, F1, G1 and H1: Row 1 already has its 1 water cell. The rest stay dry. So E1 is a dry cell.",
      set: [[4,2]] },
    // 4
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[5,2],[6,2],[7,2]] },
    // 5
    { hint: "Suppose B2 is a water cell.\nThen C2, A3, B3, C3 and D3 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A3, B3, C3 and D3: Row 3 already has its 2 water cells. The rest stay dry. So B2 is a dry cell.",
      set: [[10,2]] },
    // 6
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose A3 is a water cell.\nThen B3, C3 and D3 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A3, B3, C3 and D3: Row 3 already has its 2 water cells. The rest stay dry. So A3 is a dry cell.",
      set: [[18,2]] },
    // 8
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[19,2],[20,2],[21,2]] },
    // 9
    { hint: "Suppose E3 is a water cell.\nThen F3, G3, E4 and F4 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at E3, F3 and G3: Row 3 already has its 2 water cells. The rest stay dry. So E3 is a dry cell.",
      set: [[22,2]] },
    // 10
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[23,2],[24,2]] },
    // 11
    { hint: "Row 3 needs 2 water cells. The open cells must all be filled.",
      set: [[25,1],[26,1]] },
    // 12
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[35,1]] },
    // 13
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[33,1],[34,1]] },
    // 14
    { hint: "Suppose A4 is a dry cell.\nThen B4 and C4 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4 and I4: Row 4 needs 7 water cells. The open cells must all be filled. So A4 is a water cell.",
      set: [[27,1]] },
    // 15
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[28,1],[29,1]] },
    // 16
    { hint: "Suppose E4 is a water cell.\nThen F4 is a water cell, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A4, B4, C4, E4, F4, G4, H4 and I4: Row 4 already has its 7 water cells. The rest stay dry. So E4 is a dry cell.",
      set: [[31,2]] },
    // 17
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[32,2]] },
    // 18
    { hint: "Row 4 needs 7 water cells. The open cells must all be filled.",
      set: [[30,1]] },
    // 19
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[39,1],[40,1],[49,1]] },
    // 20
    { hint: "Suppose B5 is a water cell.\nThen C5, C6 and D6 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at C4, C5 and C6: Column 3 already has its 2 water cells. The rest stay dry. So B5 is a dry cell.",
      set: [[37,2]] },
    // 21
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[38,2]] },
    // 22
    { hint: "Suppose F5 is a dry cell.\nThen G5 and H5 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 needs 5 water cells. The open cells must all be filled. So F5 is a water cell.",
      set: [[41,1]] },
    // 23
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[42,1],[43,1],[50,1],[51,1]] },
    // 24
    { hint: "Row 5 already has its 5 water cells. The rest stay dry.",
      set: [[36,2],[44,2]] },
    // 25
    { hint: "Suppose H2 is a dry cell.\nThen I1 and I2 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8 and I9: Column 9 needs 7 water cells. The open cells must all be filled. So H2 is a water cell.",
      set: [[16,1]] },
    // 26
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[17,1]] },
    // 27
    { hint: "Suppose A7 is a water cell.\nThen B7, A8, B8, A9, B9, C9, D9 and E9 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A7 and B7: Row 7 already has its 1 water cell. The rest stay dry. So A7 is a dry cell.",
      set: [[54,2]] },
    // 28
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[55,2]] },
    // 29
    { hint: "Suppose C7 is a water cell.\nThen D7, C8, D8 and E8 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at C7 and D7: Row 7 already has its 1 water cell. The rest stay dry. So C7 is a dry cell.",
      set: [[56,2]] },
    // 30
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[57,2]] },
    // 31
    { hint: "Suppose E7 is a water cell.\nThen F7, F8, F9 and G9 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at E7 and F7: Row 7 already has its 1 water cell. The rest stay dry. So E7 is a dry cell.",
      set: [[58,2]] },
    // 32
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[59,2]] },
    // 33
    { hint: "Suppose G7 is a water cell.\nThen H7 is a water cell, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at G7 and H7: Row 7 already has its 1 water cell. The rest stay dry. So G7 is a dry cell.",
      set: [[60,2]] },
    // 34
    { hint: "Column 7 needs 6 water cells. The open cells must all be filled.",
      set: [[15,1],[69,1],[78,1]] },
    // 35
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[61,2]] },
    // 36
    { hint: "Row 7 needs 1 water cell. The open cells must all be filled.",
      set: [[62,1]] },
    // 37
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[77,1]] },
    // 38
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[70,1],[71,1]] },
    // 39
    { hint: "Column 8 already has its 5 water cells. The rest stay dry.",
      set: [[52,2],[79,2]] },
    // 40
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[80,2]] },
    // 41
    { hint: "Row 9 needs 7 water cells. The open cells must all be filled.",
      set: [[72,1],[73,1],[74,1],[75,1],[76,1]] },
    // 42
    { hint: "Column 3 already has its 2 water cells. The rest stay dry.",
      set: [[47,2],[65,2]] },
    // 43
    { hint: "Column 5 already has its 3 water cells. The rest stay dry.",
      set: [[13,2],[67,2]] },
    // 44
    { hint: "Column 9 needs 7 water cells. The open cells must all be filled.",
      set: [[8,1],[53,1]] },
    // 45
    { hint: "Row 1 already has its 1 water cell. The rest stay dry.",
      set: [[0,2]] },
    // 46
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[48,2]] },
    // 47
    { hint: "Row 6 needs 6 water cells. The open cells must all be filled.",
      set: [[45,1],[46,1]] },
    // 48
    { hint: "Column 1 already has its 3 water cells. The rest stay dry.",
      set: [[9,2],[63,2]] },
    // 49
    { hint: "Column 2 already has its 3 water cells. The rest stay dry.",
      set: [[64,2]] },
    // 50
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[66,2]] },
    // 51
    { hint: "Row 8 needs 4 water cells. The open cells must all be filled.",
      set: [[68,1]] },
    // 52
    { hint: "Column 4 needs 4 water cells. The open cells must all be filled.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
