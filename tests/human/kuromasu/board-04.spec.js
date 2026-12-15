// Kuromasu, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuromasu', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia3Vyb21hc3UiLCJkIjp7Im4iOjEwLCJnIjoiMDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwNTA1NDAyMDAwMDBiMDAwMDA0MDAwMDAwMDAwMDAwMDAwMDAwMDAwOTAwMDAwMDAwNzAwNjcwMDIwMDAwMDkwMDAwMDAwMGQwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This 13 can not see enough cells in the other directions. These cells must be white.",
      set: [[84,2],[74,2],[64,2]] },
    // 2
    { hint: "Suppose I2 is a shaded cell.\nThen I1, H2, J2 and I3 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so I2 must be a white cell.",
      set: [[18,2]] },
    // 3
    { hint: "Suppose I4 is a shaded cell.\nThen I3, H4, J4 and I5 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so I4 must be a white cell.",
      set: [[38,2]] },
    // 4
    { hint: "Suppose I7 is a shaded cell.\nThen I6, H7, J7 and I8 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so I7 must be a white cell.",
      set: [[68,2]] },
    // 5
    { hint: "Suppose I9 is a shaded cell.\nThen I8, H9, J9 and I10 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so I9 must be a white cell.",
      set: [[88,2]] },
    // 6
    { hint: "Suppose D10 is a shaded cell.\nThen D9 and C10 are white cells, since shaded cells may not touch by a side.\nThen E6, E5 and E4 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so D10 must be a white cell.",
      set: [[93,2]] },
    // 7
    { hint: "Suppose C10 is a shaded cell.\nThen C9 and B10 are white cells, since shaded cells may not touch by a side.\nThen E6, E5 and E4 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so C10 must be a white cell.",
      set: [[92,2]] },
    // 8
    { hint: "Suppose F10 is a shaded cell.\nThen G10 is a white cell, since shaded cells may not touch by a side.\nThen E6, E5, E4 and E2 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so F10 must be a white cell.",
      set: [[95,2]] },
    // 9
    { hint: "Suppose D8 is a white cell.\nNow a rule is broken.\nThat is not possible, so D8 must be a shaded cell.",
      set: [[73,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[83,2]] },
    // 11
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[62,2],[52,2]] },
    // 12
    { hint: "Suppose G10 is a shaded cell.\nThen G9 and H10 are white cells, since shaded cells may not touch by a side.\nThen E6, E5 and E4 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so G10 must be a white cell.",
      set: [[96,2]] },
    // 13
    { hint: "Suppose H10 is a shaded cell.\nThen H9 and I10 are white cells, since shaded cells may not touch by a side.\nThen E6, E5 and E4 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so H10 must be a white cell.",
      set: [[97,2]] },
    // 14
    { hint: "Suppose E4 is a shaded cell.\nThen D4 and E5 are white cells, since shaded cells may not touch by a side.\nThen F5, F6 and F7 are white cells, since this 11 can not see enough cells in the other directions. These cells must be white.\nThen G4 is a white cell, since this 11 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[34,2]] },
    // 15
    { hint: "Suppose I10 is a shaded cell.\nThen J10 is a white cell, since shaded cells may not touch by a side.\nThen E6 and E5 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so I10 must be a white cell.",
      set: [[98,2]] },
    // 16
    { hint: "Suppose F2 is a shaded cell.\nThen F1, E2, G2 and F3 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[15,2]] },
    // 17
    { hint: "Suppose F5 is a shaded cell.\nThen E5, G5 and F6 are white cells, since shaded cells may not touch by a side.\nThen F3 is a white cell, since this 11 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so F5 must be a white cell.",
      set: [[45,2]] },
    // 18
    { hint: "Suppose B10 is a shaded cell.\nThen B9 and A10 are white cells, since shaded cells may not touch by a side.\nThen E6 and E5 are white cells, since this 13 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so B10 must be a white cell.",
      set: [[91,2]] },
    // 19
    { hint: "Suppose D4 is a shaded cell.\nThen D3, C4 and D5 are white cells, since shaded cells may not touch by a side.\nThen F6 is a white cell, since this 11 can not see enough cells in the other directions. These cells must be white.\nThen F7 and G7 are white cells, since this 9 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[33,2]] },
    // 20
    { hint: "Suppose I3 is a white cell.\nThen H2 is a shaded cell, since this 4 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H1 and G2 are white cells, since shaded cells may not touch by a side.\nThen G1 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen F1 is a white cell, since shaded cells may not touch by a side.\nThen G4 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H4 and G5 are white cells, since shaded cells may not touch by a side.\nThen F3 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nNow a rule is broken.\nThat is not possible, so I3 must be a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose D5 is a shaded cell.\nThen C5, E5 and D6 are white cells, since shaded cells may not touch by a side.\nThen F7, G7 and H7 are white cells, since this 9 can not see enough cells in the other directions. These cells must be white.\nThen F6 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E6 and G6 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so D5 must be a white cell.",
      set: [[43,2]] },
    // 22
    { hint: "Suppose G7 is a shaded cell.\nThen G6, F7 and H7 are white cells, since shaded cells may not touch by a side.\nThen D6 is a white cell, since this 9 can not see enough cells in the other directions. These cells must be white.\nThen F6 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E6 is a white cell, since shaded cells may not touch by a side.\nThen G4 is a white cell, since this 11 can not see enough cells in the other directions. These cells must be white.\nThen H8 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen I8 and H9 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so G7 must be a white cell.",
      set: [[66,2]] },
    // 23
    { hint: "Suppose G9 is a shaded cell.\nThen H9 is a white cell, since shaded cells may not touch by a side.\nThen F7 is a white cell, since this 9 can not see enough cells in the other directions. These cells must be white.\nThen F6 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E6 and G6 are white cells, since shaded cells may not touch by a side.\nThen G4 is a white cell, since this 11 can not see enough cells in the other directions. These cells must be white.\nThen H8 is a shaded cell, since this 6 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H7 and I8 are white cells, since shaded cells may not touch by a side.\nThen G5 is a white cell, since this 7 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so G9 must be a white cell.",
      set: [[86,2]] },
    // 24
    { hint: "Suppose G4 is a shaded cell.\nThen H4 and G5 are white cells, since shaded cells may not touch by a side.\nThen F3 is a white cell, since this 5 can not see enough cells in the other directions. These cells must be white.\nThen E2 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E1 and D2 are white cells, since shaded cells may not touch by a side.\nThen E5 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E6 is a white cell, since shaded cells may not touch by a side.\nThen D3 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C3 is a white cell, since shaded cells may not touch by a side.\nThen G2 is a white cell, since this 5 can not see enough cells in the other directions. These cells must be white.\nThen G1 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen F1 and H1 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so G4 must be a white cell.",
      set: [[36,2]] },
    // 25
    { hint: "Suppose F3 is a white cell.\nThen E2 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E1 and D2 are white cells, since shaded cells may not touch by a side.\nThen E5 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen E6 is a white cell, since shaded cells may not touch by a side.\nThen D3 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen C3 is a white cell, since shaded cells may not touch by a side.\nThen G2 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen G1 and H2 are white cells, since shaded cells may not touch by a side.\nThen G5 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H5 and G6 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[25,1]] },
    // 26
    { hint: "Suppose G2 is a shaded cell.\nThen G1 and H2 are white cells, since shaded cells may not touch by a side.\nThen G5 and G6 are white cells, since this 5 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so G2 must be a white cell.",
      set: [[16,2]] },
    // 27
    { hint: "Suppose C4 is a shaded cell.\nThen C3, B4 and C5 are white cells, since shaded cells may not touch by a side.\nThen F6 and F7 are white cells, since this 11 can not see enough cells in the other directions. These cells must be white.\nThen H4 is a white cell, since this 11 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[32,2]] },
    // 28
    { hint: "Suppose H1 is a shaded cell.\nThen G1, I1 and H2 are white cells, since shaded cells may not touch by a side.\nThen G5 is a shaded cell, since this 5 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H5 and G6 are white cells, since shaded cells may not touch by a side.\nThen H4 is a white cell, since this 4 can not see enough cells in the other directions. These cells must be white.\nNow a rule is broken.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 29
    { hint: "Suppose H2 is a white cell.\nThen H4 is a shaded cell, since this 4 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen H5 is a white cell, since shaded cells may not touch by a side.\nThen F6 and F7 are white cells, since this 11 can not see enough cells in the other directions. These cells must be white.\nThen B4 is a shaded cell, since this 11 already sees enough cells this way. The next cell must be shaded to stop the view.\nThen B3 and A4 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken.\nThat is not possible, so H2 must be a shaded cell.",
      set: [[17,1]] },
    // 30
    { hint: "This 4 can not see enough cells in the other directions. These cells must be white.",
      set: [[37,2],[47,2]] },
    // 31
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[57,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[56,2]] },
    // 33
    { hint: "Shaded cells may not touch by a side.",
      set: [[58,2]] },
    // 34
    { hint: "Shaded cells may not touch by a side.",
      set: [[67,2]] },
    // 35
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[46,1]] },
    // 36
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[6,2]] },
    // 37
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[77,1]] },
    // 38
    { hint: "Shaded cells may not touch by a side.",
      set: [[78,2]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[87,2]] },
    // 40
    { hint: "This 6 can not see enough cells in the other directions. These cells must be white.",
      set: [[65,2]] },
    // 41
    { hint: "This 6 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[55,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[54,2]] },
    // 43
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[31,2],[30,2]] },
    // 44
    { hint: "This 11 can not see enough cells in the other directions. These cells must be white.",
      set: [[39,2]] },
    // 45
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[19,1]] },
    // 46
    { hint: "Shaded cells may not touch by a side.",
      set: [[9,2]] },
    // 47
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[49,1]] },
    // 48
    { hint: "Shaded cells may not touch by a side.",
      set: [[48,2]] },
    // 49
    { hint: "Shaded cells may not touch by a side.",
      set: [[59,2]] },
    // 50
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[69,1]] },
    // 51
    { hint: "This 2 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[89,1]] },
    // 52
    { hint: "Shaded cells may not touch by a side.",
      set: [[99,2]] },
    // 53
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[82,1]] },
    // 54
    { hint: "Shaded cells may not touch by a side.",
      set: [[81,2]] },
    // 55
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[42,2]] },
    // 56
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[21,1]] },
    // 57
    { hint: "Shaded cells may not touch by a side.",
      set: [[11,2]] },
    // 58
    { hint: "Shaded cells may not touch by a side.",
      set: [[20,2]] },
    // 59
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 60
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[51,1]] },
    // 61
    { hint: "Shaded cells may not touch by a side.",
      set: [[50,2]] },
    // 62
    { hint: "Shaded cells may not touch by a side.",
      set: [[61,2]] },
    // 63
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[40,1]] },
    // 64
    { hint: "This 4 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[44,1]] },
    // 65
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[14,2]] },
    // 66
    { hint: "This 5 can not see enough cells in the other directions. These cells must be white.",
      set: [[23,2]] },
    // 67
    { hint: "This 5 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[4,1]] },
    // 68
    { hint: "Shaded cells may not touch by a side.",
      set: [[3,2]] },
    // 69
    { hint: "Shaded cells may not touch by a side.",
      set: [[5,2]] },
    // 70
    { hint: "This 13 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[90,1]] },
    // 71
    { hint: "Shaded cells may not touch by a side.",
      set: [[80,2]] },
    // 72
    { hint: "Suppose I1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 73
    { hint: "Suppose C2 is a white cell.\nNow a rule is broken.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[12,1]] },
    // 74
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 75
    { hint: "This 3 can not see enough cells in the other directions. These cells must be white.",
      set: [[1,2]] },
    // 76
    { hint: "This 3 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[0,1]] },
    // 77
    { hint: "Shaded cells may not touch by a side.",
      set: [[10,2]] },
    // 78
    { hint: "This 7 can not see enough cells in the other directions. These cells must be white.",
      set: [[71,2]] },
    // 79
    { hint: "This 7 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[70,1]] },
    // 80
    { hint: "Shaded cells may not touch by a side.",
      set: [[60,2]] },
    // 81
    { hint: "This 9 already sees enough cells this way. The next cell must be shaded to stop the view.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
