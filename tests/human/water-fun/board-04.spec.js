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
    { hint: "Suppose A4 is a dry cell.\nThen B4 and C4 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4 and I4: Row 4 already has its 7 water cells. The rest stay dry.\nThat is not possible, so A4 must be a water cell.",
      set: [[27,1]] },
    // 2
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[28,1],[29,1]] },
    // 3
    { hint: "Suppose I7 is a dry cell.\nThen I5 and I6 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8 and I9: Column 9 already has its 7 water cells. The rest stay dry.\nThat is not possible, so I7 must be a water cell.",
      set: [[62,1]] },
    // 4
    { hint: "Row 7 already has its 1 water cell. The rest stay dry.",
      set: [[54,2],[55,2],[56,2],[57,2],[58,2],[59,2],[60,2],[61,2]] },
    // 5
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[69,1],[70,1],[71,1]] },
    // 6
    { hint: "Suppose A3 is a water cell.\nThen B3, C3 and D3 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3 and I3: Row 3 already has its 2 water cells. The rest stay dry.\nThat is not possible, so A3 must be a dry cell.",
      set: [[18,2]] },
    // 7
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[10,2],[11,2],[19,2],[20,2],[21,2]] },
    // 8
    { hint: "Suppose I3 is a dry cell.\nThen I1, H2 and I2 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8 and I9: Column 9 already has its 7 water cells. The rest stay dry.\nThat is not possible, so I3 must be a water cell.",
      set: [[26,1]] },
    // 9
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[35,1]] },
    // 10
    { hint: "Suppose E3 is a water cell.\nThen F3, G3 and H3 are dry cells, since row 3 already has its 2 water cells. The rest stay dry.\nNow a rule is broken.\nThat is not possible, so E3 must be a dry cell.",
      set: [[22,2]] },
    // 11
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[23,2],[24,2]] },
    // 12
    { hint: "Row 3 needs 2 water cells. The open cells must all be filled.",
      set: [[25,1]] },
    // 13
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[33,1],[34,1]] },
    // 14
    { hint: "Suppose E4 is a water cell.\nThen D4 and F4 are dry cells, since row 4 already has its 7 water cells. The rest stay dry.\nNow a rule is broken.\nThat is not possible, so E4 must be a dry cell.",
      set: [[31,2]] },
    // 15
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[32,2]] },
    // 16
    { hint: "Row 4 needs 7 water cells. The open cells must all be filled.",
      set: [[30,1]] },
    // 17
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[39,1],[40,1],[49,1]] },
    // 18
    { hint: "Suppose B5 is a water cell.\nThen C5, C6 and D6 are water cells, since water in a tank fills everything below its level, side to side.\nNow a rule is broken at C1, C2, C3, C4, C5, C6, C7, C8 and C9: Column 3 already has its 2 water cells. The rest stay dry.\nThat is not possible, so B5 must be a dry cell.",
      set: [[37,2]] },
    // 19
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[38,2]] },
    // 20
    { hint: "Suppose F5 is a dry cell.\nThen G5 and H5 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at A5, B5, C5, D5, E5, F5, G5, H5 and I5: Row 5 already has its 5 water cells. The rest stay dry.\nThat is not possible, so F5 must be a water cell.",
      set: [[41,1]] },
    // 21
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[42,1],[43,1],[50,1],[51,1]] },
    // 22
    { hint: "Row 5 already has its 5 water cells. The rest stay dry.",
      set: [[36,2],[44,2]] },
    // 23
    { hint: "Suppose H2 is a dry cell.\nThen I1 and I2 are dry cells, since a dry cell in a tank means everything above it, side to side, is dry too.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8 and I9: Column 9 already has its 7 water cells. The rest stay dry.\nThat is not possible, so H2 must be a water cell.",
      set: [[16,1]] },
    // 24
    { hint: "Column 8 already has its 5 water cells. The rest stay dry.",
      set: [[7,2],[52,2],[79,2]] },
    // 25
    { hint: "Water in a tank fills everything below its level, side to side.",
      set: [[17,1]] },
    // 26
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[80,2]] },
    // 27
    { hint: "Row 9 needs 7 water cells. The open cells must all be filled.",
      set: [[72,1],[73,1],[74,1],[75,1],[76,1],[77,1],[78,1]] },
    // 28
    { hint: "Column 3 already has its 2 water cells. The rest stay dry.",
      set: [[2,2],[47,2],[65,2]] },
    // 29
    { hint: "Column 5 already has its 3 water cells. The rest stay dry.",
      set: [[4,2],[13,2],[67,2]] },
    // 30
    { hint: "Column 9 needs 7 water cells. The open cells must all be filled.",
      set: [[8,1],[53,1]] },
    // 31
    { hint: "Row 1 already has its 1 water cell. The rest stay dry.",
      set: [[0,2],[1,2],[3,2],[5,2],[6,2]] },
    // 32
    { hint: "Column 7 needs 6 water cells. The open cells must all be filled.",
      set: [[15,1]] },
    // 33
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[48,2]] },
    // 34
    { hint: "Row 6 needs 6 water cells. The open cells must all be filled.",
      set: [[45,1],[46,1]] },
    // 35
    { hint: "Column 1 already has its 3 water cells. The rest stay dry.",
      set: [[9,2],[63,2]] },
    // 36
    { hint: "Column 2 already has its 3 water cells. The rest stay dry.",
      set: [[64,2]] },
    // 37
    { hint: "A dry cell in a tank means everything above it, side to side, is dry too.",
      set: [[66,2]] },
    // 38
    { hint: "Row 8 needs 4 water cells. The open cells must all be filled.",
      set: [[68,1]] },
    // 39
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
