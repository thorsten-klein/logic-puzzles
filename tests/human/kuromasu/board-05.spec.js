// Kuromasu, board 05 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 5, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjExLCJnIjoiMDAwMDAwMDAzMDYwMDAwMDkwMDA2MDUwMDIwMDAwMDAwMDcwMDAwNTA2MDAwMDAwMGMwMDAwMDAwMGMwMDAwMDAwMjAwMDAwMDAwMDAwMDA3MDYwMDAwMDBkMDAwMDAwMDAwMDQwMDUwMDcwMDIwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[90,2]] },
    // 2
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since shaded cells may not touch by a side.\nThen B3 and C3 are white cells, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[33,2]] },
    // 3
    { hint: "Suppose C4 is a shaded cell.\nThen C3, D4 and C5 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[35,2]] },
    // 4
    { hint: "Suppose B8 is a shaded cell.\nThen B7, A8 and C8 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so B8 must be a white cell.",
      set: [[78,2]] },
    // 5
    { hint: "Suppose A11 is a shaded cell.\nThen A10 and B11 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so A11 must be a white cell.",
      set: [[110,2]] },
    // 6
    { hint: "Suppose C11 is a shaded cell.\nThen C10, B11 and D11 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so C11 must be a white cell.",
      set: [[112,2]] },
    // 7
    { hint: "Suppose J11 is a shaded cell.\nThen J10, I11 and K11 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so J11 must be a white cell.",
      set: [[119,2]] },
    // 8
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2, D2 and C3 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose E3 is a white cell.\nThen D2 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen D1 and E2 are white cells, since shaded cells may not touch by a side.\nThen F3 is a white cell, since this 9 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[26,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[15,2]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[27,2]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 13
    { hint: "Suppose B6 is a shaded cell.\nThen B5, A6, C6 and B7 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[56,2]] },
    // 14
    { hint: "Suppose K2 is a shaded cell.\nThen K3 is a white cell, since shaded cells may not touch by a side.\nThen J1, H1, G1 and F1 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so K2 must be a white cell.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose K3 is a shaded cell.\nThen J3 and K4 are white cells, since shaded cells may not touch by a side.\nThen J1, H1 and G1 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so K3 must be a white cell.",
      set: [[32,2]] },
    // 16
    { hint: "Suppose K4 is a shaded cell.\nThen J4 and K5 are white cells, since shaded cells may not touch by a side.\nThen J1 and H1 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so K4 must be a white cell.",
      set: [[43,2]] },
    // 17
    { hint: "Suppose J3 is a shaded cell.\nThen I3 and J4 are white cells, since shaded cells may not touch by a side.\nThen I2, H2 and G2 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so J3 must be a white cell.",
      set: [[31,2]] },
    // 18
    { hint: "Suppose E6 is a shaded cell.\nThen E5, F6 and E7 are white cells, since shaded cells may not touch by a side.\nThen D5 and D4 are white cells, since this 12 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E6 must be a white cell.",
      set: [[59,2]] },
    // 19
    { hint: "Suppose H9 is a shaded cell.\nThen H8, G9 and I9 are white cells, since shaded cells may not touch by a side.\nThen B7 and B5 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so H9 must be a white cell.",
      set: [[95,2]] },
    // 20
    { hint: "Suppose G9 is a shaded cell.\nThen G8, F9 and G10 are white cells, since shaded cells may not touch by a side.\nThen B7 and B5 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so G9 must be a white cell.",
      set: [[94,2]] },
    // 21
    { hint: "Suppose F9 is a shaded cell.\nThen E9 and F10 are white cells, since shaded cells may not touch by a side.\nThen B7, B5 and B3 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so F9 must be a white cell.",
      set: [[93,2]] },
    // 22
    { hint: "Suppose E9 is a shaded cell.\nThen E8 and D9 are white cells, since shaded cells may not touch by a side.\nThen B7, B5, B3 and B2 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E9 must be a white cell.",
      set: [[92,2]] },
    // 23
    { hint: "Suppose D9 is a shaded cell.\nThen D10 is a white cell, since shaded cells may not touch by a side.\nThen B7, B5, B3, B2 and B1 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so D9 must be a white cell.",
      set: [[91,2]] },
    // 24
    { hint: "Suppose B7 is a white cell.\nThen A6 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen A5 is a white cell, since shaded cells may not touch by a side.\nThen A8 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen A9 is a white cell, since shaded cells may not touch by a side.\nThen C7 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C6, D7 and C8 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so B7 must be a shaded cell.",
      set: [[67,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[68,2]] },
    // 26
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[96,2],[97,2]] },
    // 27
    { hint: "Suppose A6 is a shaded cell.\nThen A5 is a white cell, since shaded cells may not touch by a side.\nThen A8 is a white cell, since this 2 can not see enough cells in the other directions. These cells must be white.\nThen A9 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen A10 is a white cell, since shaded cells may not touch by a side.\nThen B11 is a white cell, since this 13 can not see enough cells in the other directions. These cells must be white.\nThen K9 is a white cell, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so A6 must be a white cell.",
      set: [[55,2]] },
    // 28
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[44,1]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[45,2]] },
    // 30
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[23,2]] },
    // 31
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[77,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[88,2]] },
    // 33
    { hint: "Suppose A1 is a shaded cell.\nThen B1 and A2 are white cells, since shaded cells may not touch by a side.\nThen C3 is a white cell, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 34
    { hint: "Suppose A2 is a shaded cell.\nThen B2 is a white cell, since shaded cells may not touch by a side.\nThen C3 is a white cell, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[11,2]] },
    // 35
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[24,1]] },
    // 36
    { hint: "Suppose D2 is a shaded cell.\nThen D1 is a white cell, since shaded cells may not touch by a side.\nThen D4 is a white cell, since this 2 can not see enough cells in the other directions. These cells must be white.\nThen D5 is a shaded cell, since this 2 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C5 and E5 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[14,2]] },
    // 37
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[3,1]] },
    // 38
    { hint: "Shaded cells may not touch by a side.",
      set: [[2,2]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[4,2]] },
    // 40
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[36,1]] },
    // 41
    { hint: "Shaded cells may not touch by a side.",
      set: [[47,2]] },
    // 42
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[12,2]] },
    // 43
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[1,1]] },
    // 44
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[60,2]] },
    // 45
    { hint: "Suppose F4 is a white cell.\nNow a rule is broken.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[38,1]] },
    // 46
    { hint: "This 9 can not see enough cells in the other directions. These cells must be white.",
      set: [[17,2]] },
    // 47
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[71,2]] },
    // 48
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[50,2]] },
    // 49
    { hint: "Suppose E8 is a white cell.\nNow a rule is broken.\nThat is not possible, so E8 must be a shaded cell.",
      set: [[81,1]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[70,2]] },
    // 51
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[69,2]] },
    // 52
    { hint: "Suppose J4 is a shaded cell.\nThen J5 is a white cell, since shaded cells may not touch by a side.\nThen I2 and H2 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so J4 must be a white cell.",
      set: [[42,2]] },
    // 53
    { hint: "Suppose H4 is a white cell.\nNow a rule is broken.\nThat is not possible, so H4 must be a shaded cell.",
      set: [[40,1]] },
    // 54
    { hint: "Shaded cells may not touch by a side.",
      set: [[29,2]] },
    // 55
    { hint: "Shaded cells may not touch by a side.",
      set: [[51,2]] },
    // 56
    { hint: "Suppose G3 is a shaded cell.\nThen G6, G7 and G8 are white cells, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so G3 must be a white cell.",
      set: [[28,2]] },
    // 57
    { hint: "Suppose I5 is a shaded cell.\nThen J5 and I6 are white cells, since shaded cells may not touch by a side.\nThen I3 and I2 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so I5 must be a white cell.",
      set: [[52,2]] },
    // 58
    { hint: "Suppose E5 is a shaded cell.\nThen F10 and F11 are white cells, since this 12 can not see enough cells in the other directions. These cells must be white.\nThen J5 and K5 are white cells, since this 12 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E5 must be a white cell.",
      set: [[48,2]] },
    // 59
    { hint: "Suppose I6 is a shaded cell.\nThen H6, J6 and I7 are white cells, since shaded cells may not touch by a side.\nThen I3 and I2 are white cells, since this 6 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so I6 must be a white cell.",
      set: [[63,2]] },
    // 60
    { hint: "Suppose G8 is a white cell.\nThen F10 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen G10 and F11 are white cells, since shaded cells may not touch by a side.\nThen H8 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H7 and I8 are white cells, since shaded cells may not touch by a side.\nThen D10 and C10 are white cells, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so G8 must be a shaded cell.",
      set: [[83,1]] },
    // 61
    { hint: "Shaded cells may not touch by a side.",
      set: [[72,2]] },
    // 62
    { hint: "Shaded cells may not touch by a side.",
      set: [[84,2]] },
    // 63
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[104,2]] },
    // 64
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[115,1]] },
    // 65
    { hint: "Shaded cells may not touch by a side.",
      set: [[114,2]] },
    // 66
    { hint: "Shaded cells may not touch by a side.",
      set: [[116,2]] },
    // 67
    { hint: "Suppose C5 is a white cell.\nNow a rule is broken.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[46,1]] },
    // 68
    { hint: "Shaded cells may not touch by a side.",
      set: [[57,2]] },
    // 69
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[53,2]] },
    // 70
    { hint: "This 12 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[54,1]] },
    // 71
    { hint: "Shaded cells may not touch by a side.",
      set: [[65,2]] },
    // 72
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[9,2]] },
    // 73
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[19,1]] },
    // 74
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 75
    { hint: "Shaded cells may not touch by a side.",
      set: [[30,2]] },
    // 76
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[7,1]] },
    // 77
    { hint: "Shaded cells may not touch by a side.",
      set: [[6,2]] },
    // 78
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[5,1]] },
    // 79
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[64,1]] },
    // 80
    { hint: "Shaded cells may not touch by a side.",
      set: [[75,2]] },
    // 81
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[61,1]] },
    // 82
    { hint: "Shaded cells may not touch by a side.",
      set: [[62,2]] },
    // 83
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[74,1]] },
    // 84
    { hint: "Shaded cells may not touch by a side.",
      set: [[73,2]] },
    // 85
    { hint: "Shaded cells may not touch by a side.",
      set: [[85,2]] },
    // 86
    { hint: "This 12 can not see enough cells in the other directions. These cells must be white.",
      set: [[102,2],[113,2]] },
    // 87
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[79,1]] },
    // 88
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[101,1]] },
    // 89
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[105,1]] },
    // 90
    { hint: "Suppose K7 is a shaded cell.\nThen K8 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so K7 must be a white cell.",
      set: [[76,2]] },
    // 91
    { hint: "Suppose I11 is a shaded cell.\nThen I10 and H11 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so I11 must be a white cell.",
      set: [[118,2]] },
    // 92
    { hint: "Suppose I10 is a white cell.\nThen H11 is a shaded cell, since this 7 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen J10 is a shaded cell, since this 7 already sees enough cells this way. The next cell must be shaded to stop the view.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I10 must be a shaded cell.",
      set: [[107,1]] },
    // 93
    { hint: "Shaded cells may not touch by a side.",
      set: [[108,2]] },
    // 94
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[117,2]] },
    // 95
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[98,1]] },
    // 96
    { hint: "Shaded cells may not touch by a side.",
      set: [[87,2]] },
    // 97
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[111,2]] },
    // 98
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[99,1]] },
    // 99
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[120,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
