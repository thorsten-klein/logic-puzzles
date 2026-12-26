// Binairo, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6MTAsImciOiIwMDAwMjAxMDIwMDAwMTEwMTAwMDAwMDAwMDAyMDAwMTAxMTAwMDAwMDIwMDAwMjIwMDAwMDAxMjAwMjAwMDAwMDAwMDIwMDAwMDAwMTAwMDEwMDEwMDAwMDEwMDAwMjAwMDAwIn19',
  steps: [
    // 1
    { hint: "Three 1s next to each other are not allowed.",
      set: [[12,2]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[15,2]] },
    // 3
    { hint: "Three 1s next to each other are not allowed.",
      set: [[32,2]] },
    // 4
    { hint: "Three 0s next to each other are not allowed.",
      set: [[22,1]] },
    // 5
    { hint: "Three 1s next to each other are not allowed.",
      set: [[35,2]] },
    // 6
    { hint: "Three 1s next to each other are not allowed.",
      set: [[23,2]] },
    // 7
    { hint: "Three 0s next to each other are not allowed.",
      set: [[45,1]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[48,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[24,2]] },
    // 10
    { hint: "Three 0s next to each other are not allowed.",
      set: [[25,1]] },
    // 11
    { hint: "Three 1s next to each other are not allowed.",
      set: [[44,2]] },
    // 12
    { hint: "Three 1s next to each other are not allowed.",
      set: [[26,2]] },
    // 13
    { hint: "Three 0s next to each other are not allowed.",
      set: [[28,1]] },
    // 14
    { hint: "Three 0s next to each other are not allowed.",
      set: [[36,1]] },
    // 15
    { hint: "Three 0s next to each other are not allowed.",
      set: [[37,1]] },
    // 16
    { hint: "Row 4 already has 5 1s. The rest are 0s.",
      set: [[30,2],[38,2],[39,2]] },
    // 17
    { hint: "Three 0s next to each other are not allowed.",
      set: [[78,1]] },
    // 18
    { hint: "Three 1s next to each other are not allowed.",
      set: [[77,2]] },
    // 19
    { hint: "Suppose I2 is a 0.\nThen I9 and I10 are 1s, since column 9 already has 5 0s. The rest are 1s.\nNow a rule is broken at I8, I9 and I10: Three 1s next to each other are not allowed. So I2 is a 1.",
      set: [[18,1]] },
    // 20
    { hint: "Three 1s next to each other are not allowed.",
      set: [[17,2]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[7,1]] },
    // 22
    { hint: "Three 1s next to each other are not allowed.",
      set: [[5,2]] },
    // 23
    { hint: "Three 0s next to each other are not allowed.",
      set: [[3,1]] },
    // 24
    { hint: "Suppose J2 is a 1.\nThen A2 and B2 are 0s, since row 2 already has 5 1s. The rest are 0s.\nNow a rule is broken at A2, B2 and C2: Three 0s next to each other are not allowed. So J2 is a 0.",
      set: [[19,2]] },
    // 25
    { hint: "Three 0s next to each other are not allowed.",
      set: [[29,1]] },
    // 26
    { hint: "Suppose D5 is a 1.\nThen D6, D7, D8 and D10 are 0s, since column 4 already has 5 1s. The rest are 0s.\nNow a rule is broken at D6, D7 and D8: Three 0s next to each other are not allowed. So D5 is a 0.",
      set: [[43,2]] },
    // 27
    { hint: "Row 5 already has 5 0s. The rest are 1s.",
      set: [[40,1],[42,1],[49,1]] },
    // 28
    { hint: "Suppose A3 is a 1.\nThen B3 is a 0, since row 3 already has 5 1s. The rest are 0s.\nNow row 5 is the same as another row. So A3 is a 0.",
      set: [[20,2]] },
    // 29
    { hint: "Three 0s next to each other are not allowed.",
      set: [[10,1]] },
    // 30
    { hint: "Row 2 already has 5 1s. The rest are 0s.",
      set: [[11,2]] },
    // 31
    { hint: "Row 3 already has 5 0s. The rest are 1s.",
      set: [[21,1]] },
    // 32
    { hint: "Suppose F7 is a 0.\nThen F8, F9 and F10 are 1s, since column 6 already has 5 0s. The rest are 1s.\nNow a rule is broken at F8, F9 and F10: Three 1s next to each other are not allowed. So F7 is a 1.",
      set: [[65,1]] },
    // 33
    { hint: "Suppose D8 is a 1.\nThen D6, D7 and D10 are 0s, since column 4 already has 5 1s. The rest are 0s.\nNow a rule is broken at D5, D6 and D7: Three 0s next to each other are not allowed. So D8 is a 0.",
      set: [[73,2]] },
    // 34
    { hint: "Suppose E9 is a 0.\nThen E7 and E8 are 1s, since column 5 already has 5 0s. The rest are 1s.\nNow a rule is broken at E6, E7 and E8: Three 1s next to each other are not allowed. So E9 is a 1.",
      set: [[84,1]] },
    // 35
    { hint: "Three 1s next to each other are not allowed.",
      set: [[82,2]] },
    // 36
    { hint: "Three 1s next to each other are not allowed.",
      set: [[85,2]] },
    // 37
    { hint: "Column 6 already has 5 0s. The rest are 1s.",
      set: [[75,1],[95,1]] },
    // 38
    { hint: "Three 1s next to each other are not allowed.",
      set: [[74,2]] },
    // 39
    { hint: "Column 5 already has 5 0s. The rest are 1s.",
      set: [[64,1]] },
    // 40
    { hint: "Three 1s next to each other are not allowed.",
      set: [[63,2]] },
    // 41
    { hint: "Three 0s next to each other are not allowed.",
      set: [[53,1]] },
    // 42
    { hint: "Column 4 already has 5 1s. The rest are 0s.",
      set: [[93,2]] },
    // 43
    { hint: "Three 1s next to each other are not allowed.",
      set: [[52,2]] },
    // 44
    { hint: "Three 1s next to each other are not allowed.",
      set: [[66,2]] },
    // 45
    { hint: "Three 0s next to each other are not allowed.",
      set: [[67,1]] },
    // 46
    { hint: "Three 0s next to each other are not allowed.",
      set: [[56,1]] },
    // 47
    { hint: "Column 7 already has 5 1s. The rest are 0s.",
      set: [[86,2],[96,2]] },
    // 48
    { hint: "Three 0s next to each other are not allowed.",
      set: [[72,1]] },
    // 49
    { hint: "Three 0s next to each other are not allowed.",
      set: [[87,1]] },
    // 50
    { hint: "Row 9 already has 5 1s. The rest are 0s.",
      set: [[81,2],[88,2]] },
    // 51
    { hint: "Column 9 already has 5 0s. The rest are 1s.",
      set: [[98,1]] },
    // 52
    { hint: "Three 0s next to each other are not allowed.",
      set: [[92,1]] },
    // 53
    { hint: "Suppose C1 is a 0.\nThen C7 is a 1, since column 3 already has 5 0s. The rest are 1s.\nNow column 6 is the same as another column. So C1 is a 1.",
      set: [[2,1]] },
    // 54
    { hint: "Three 1s next to each other are not allowed.",
      set: [[1,2]] },
    // 55
    { hint: "Column 3 already has 5 1s. The rest are 0s.",
      set: [[62,2]] },
    // 56
    { hint: "Three 0s next to each other are not allowed.",
      set: [[61,1]] },
    // 57
    { hint: "Suppose B10 is a 0.\nThen B6 and B8 are 1s, since column 2 already has 5 0s. The rest are 1s.\nNow a rule is broken at B6, B7 and B8: Three 1s next to each other are not allowed. So B10 is a 1.",
      set: [[91,1]] },
    // 58
    { hint: "Three 1s next to each other are not allowed.",
      set: [[90,2]] },
    // 59
    { hint: "Suppose H10 is a 0.\nThen J10 is a 1, since row 10 already has 5 0s. The rest are 1s.\nNow row 10 is the same as another row. So H10 is a 1.",
      set: [[97,1]] },
    // 60
    { hint: "Column 8 already has 5 1s. The rest are 0s.",
      set: [[57,2]] },
    // 61
    { hint: "Three 0s next to each other are not allowed.",
      set: [[59,1]] },
    // 62
    { hint: "Row 10 already has 5 1s. The rest are 0s.",
      set: [[99,2]] },
    // 63
    { hint: "Three 1s next to each other are not allowed.",
      set: [[69,2]] },
    // 64
    { hint: "Row 7 already has 5 0s. The rest are 1s.",
      set: [[60,1]] },
    // 65
    { hint: "Three 1s next to each other are not allowed.",
      set: [[50,2]] },
    // 66
    { hint: "Three 1s next to each other are not allowed.",
      set: [[70,2]] },
    // 67
    { hint: "Column 1 already has 5 0s. The rest are 1s.",
      set: [[0,1]] },
    // 68
    { hint: "Row 1 already has 5 1s. The rest are 0s.",
      set: [[9,2]] },
    // 69
    { hint: "Row 6 already has 5 0s. The rest are 1s.",
      set: [[51,1]] },
    // 70
    { hint: "Column 2 already has 5 1s. The rest are 0s.",
      set: [[71,2]] },
    // 71
    { hint: "Row 8 already has 5 0s. The rest are 1s.",
      set: [[79,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
