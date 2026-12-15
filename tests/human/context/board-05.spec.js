// Context, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLi4uLi4wLi4uLi4yMS4wMC4wMS4uLjIuLi4uMC4wLi4uLjEuLjIwLjIuLjAuLi4uLjEuLjEwLi4uMS4uMC4uMTExLi4xLi4xLi4uLjEuLjAuLi4uLjIuLi4xMS4yLi4uLi4uMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E1 is a shaded cell.\nThen D1, F1 and E2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose G1 is a shaded cell.\nThen F1, H1 and G2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose H1 is a shaded cell.\nThen I1 and H2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 4
    { hint: "Suppose J4 is a shaded cell.\nThen J3, I4 and J5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so J4 must be a white cell.",
      set: [[39,2]] },
    // 5
    { hint: "Suppose A6 is a shaded cell.\nThen A5, B6 and A7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A6 must be a white cell.",
      set: [[50,2]] },
    // 6
    { hint: "Suppose A8 is a shaded cell.\nThen A7, B8 and A9 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A8 must be a white cell.",
      set: [[70,2]] },
    // 7
    { hint: "Suppose J9 is a shaded cell.\nThen J8, I9 and J10 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so J9 must be a white cell.",
      set: [[89,2]] },
    // 8
    { hint: "Suppose F2 is a shaded cell.\nThen F1, E2, G2 and F3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[15,2]] },
    // 9
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[5,2],[25,2],[14,2],[16,2]] },
    // 10
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[24,2],[13,2]] },
    // 11
    { hint: "Suppose I2 is a shaded cell.\nThen I1, H2, J2 and I3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so I2 must be a white cell.",
      set: [[18,2]] },
    // 12
    { hint: "Suppose G3 is a shaded cell.\nThen H3 and G4 are white cells, since shaded cells must never touch by a side.\nThen H2 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nNow a rule is broken.\nThat is not possible, so G3 must be a white cell.",
      set: [[26,2]] },
    // 13
    { hint: "Suppose H3 is a shaded cell.\nThen H2, I3 and H4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so H3 must be a white cell.",
      set: [[27,2]] },
    // 14
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[17,2],[37,2],[28,2]] },
    // 15
    { hint: "Suppose J1 is a shaded cell.\nThen I1 and J2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so J1 must be a white cell.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose I1 is a white cell.\nThen J2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen J3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so I1 must be a shaded cell.",
      set: [[8,1]] },
    // 17
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[19,2]] },
    // 18
    { hint: "Suppose G5 is a shaded cell.\nThen G4, F5, H5 and G6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G5 must be a white cell.",
      set: [[46,2]] },
    // 19
    { hint: "Suppose I5 is a shaded cell.\nThen I4, H5, J5 and I6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so I5 must be a white cell.",
      set: [[48,2]] },
    // 20
    { hint: "Suppose G4 is a white cell.\nThen H5 and I4 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nThen J3 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nNow a rule is broken.\nThat is not possible, so G4 must be a shaded cell.",
      set: [[36,1]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 22
    { hint: "Suppose D6 is a shaded cell.\nThen D5, C6, E6 and D7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D6 must be a white cell.",
      set: [[53,2]] },
    // 23
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[43,2],[63,2],[52,2],[54,2]] },
    // 24
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[33,2],[42,2],[44,2]] },
    // 25
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[34,1]] },
    // 26
    { hint: "Suppose I10 is a white cell.\nThen J10 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen J8 and I9 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen J7 and I8 are white cells, since this white 0 needs exactly 0 shaded side neighbours.\nNow a rule is broken.\nThat is not possible, so I10 must be a shaded cell.",
      set: [[98,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[88,2]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[97,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[99,2]] },
    // 30
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[79,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[78,2]] },
    // 33
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[68,2]] },
    // 34
    { hint: "Suppose J5 is a shaded cell.\nThen J6 is a white cell, since shaded cells must never touch by a side.\nThen I4 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nThen H5 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen H6 is a white cell, since shaded cells must never touch by a side.\nThen I6 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so J5 must be a white cell.",
      set: [[49,2]] },
    // 35
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[59,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 37
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[67,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[66,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[77,2]] },
    // 41
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[47,2],[56,2]] },
    // 42
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[38,1]] },
    // 43
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[29,2]] },
    // 44
    { hint: "Suppose F9 is a shaded cell.\nThen F8, E9, G9 and F10 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F9 must be a white cell.",
      set: [[85,2]] },
    // 45
    { hint: "Suppose F7 is a shaded cell.\nThen F6, E7 and F8 are white cells, since shaded cells must never touch by a side.\nThen E8 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen G8 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen G9 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F7 must be a white cell.",
      set: [[65,2]] },
    // 46
    { hint: "Suppose C3 is a shaded cell.\nThen C2, B3, D3 and C4 are white cells, since shaded cells must never touch by a side.\nThen C1 and B2 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen B1 and A2 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen A1 and A3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C3 must be a white cell.",
      set: [[22,2]] },
    // 47
    { hint: "Suppose B7 is a shaded cell.\nThen B6, A7, C7 and B8 are white cells, since shaded cells must never touch by a side.\nThen A5 is a white cell, since as a shaded cell this 2 could not be right, so it is white.\nThen A4 and B5 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen A3 and B4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B7 must be a white cell.",
      set: [[61,2]] },
    // 48
    { hint: "Suppose A9 is a shaded cell.\nThen B9 and A10 are white cells, since shaded cells must never touch by a side.\nThen B10 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C10 is a white cell, since as a shaded cell this 2 could not be right, so it is white.\nThen C9 and D10 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen C8, D9 and E10 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A9 must be a white cell.",
      set: [[80,2]] },
    // 49
    { hint: "Suppose B9 is a shaded cell.\nThen B8, C9 and B10 are white cells, since shaded cells must never touch by a side.\nThen C8 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen A10 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen C10 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen D10 is a white cell, since shaded cells must never touch by a side.\nThen D9 is a shaded cell, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen D8 and E9 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a white cell.",
      set: [[81,2]] },
    // 50
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[90,2]] },
    // 51
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[91,1]] },
    // 52
    { hint: "Shaded cells must never touch by a side.",
      set: [[92,2]] },
    // 53
    { hint: "Suppose D9 is a shaded cell.\nThen D8, C9, E9 and D10 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D9 must be a white cell.",
      set: [[83,2]] },
    // 54
    { hint: "Suppose B2 is a shaded cell.\nThen B1, A2, C2 and B3 are white cells, since shaded cells must never touch by a side.\nThen C1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen A1 and A3 are shaded cells, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen A4 is a white cell, since shaded cells must never touch by a side.\nThen C4 and D3 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen B4 is a white cell, since shaded cells must never touch by a side.\nThen F5 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[11,2]] },
    // 55
    { hint: "Suppose A3 is a shaded cell.\nThen A2, B3 and A4 are white cells, since shaded cells must never touch by a side.\nThen B1 and C2 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen A1 and C1 are white cells, since shaded cells must never touch by a side.\nThen D1 and D3 are white cells, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen C4 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen B4 is a white cell, since shaded cells must never touch by a side.\nThen F5 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen F6 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[20,2]] },
    // 56
    { hint: "Suppose A7 is a shaded cell.\nThen B6 and B8 are white cells, since this shaded 0 needs exactly 0 shaded corner neighbours.\nThen A5 is a white cell, since as a shaded cell this 2 could not be right, so it is white.\nThen A4 and B5 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen B4 is a white cell, since shaded cells must never touch by a side.\nThen C7 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C8 is a white cell, since shaded cells must never touch by a side.\nThen D8 and E7 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen E8 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen F8 and E9 are white cells, since shaded cells must never touch by a side.\nThen F6 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen F5 is a white cell, since shaded cells must never touch by a side.\nThen D3 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so A7 must be a white cell.",
      set: [[60,2]] },
    // 57
    { hint: "Suppose D8 is a shaded cell.\nThen C8 and E8 are white cells, since shaded cells must never touch by a side.\nThen C7 and E7 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen B6 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nThen A5 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen A4 is a white cell, since shaded cells must never touch by a side.\nThen B4 is a shaded cell, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen B3 and C4 are white cells, since shaded cells must never touch by a side.\nThen C2 and D3 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nThen B1 and D1 are white cells, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen A2 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen A1 is a white cell, since shaded cells must never touch by a side.\nThen F5 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so D8 must be a white cell.",
      set: [[73,2]] },
    // 58
    { hint: "Suppose A4 is a white cell.\nThen A5 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen B5 is a white cell, since shaded cells must never touch by a side.\nThen B4 and B6 are shaded cells, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen B3 and C4 are white cells, since shaded cells must never touch by a side.\nThen C2 and D3 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nThen B1 and D1 are white cells, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen A2 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen A1 is a white cell, since shaded cells must never touch by a side.\nThen F5 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen C7 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E7 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E8 is a white cell, since shaded cells must never touch by a side.\nThen F6 and F8 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[30,1]] },
    // 59
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 60
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 61
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[41,1]] },
    // 62
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 63
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[62,1]] },
    // 64
    { hint: "Shaded cells must never touch by a side.",
      set: [[72,2]] },
    // 65
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[64,2]] },
    // 66
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[74,1]] },
    // 67
    { hint: "Shaded cells must never touch by a side.",
      set: [[75,2]] },
    // 68
    { hint: "Shaded cells must never touch by a side.",
      set: [[84,2]] },
    // 69
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[55,1]] },
    // 70
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 71
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[23,1]] },
    // 72
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[71,1]] },
    // 73
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[82,2]] },
    // 74
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[95,1],[86,1]] },
    // 75
    { hint: "Shaded cells must never touch by a side.",
      set: [[76,2]] },
    // 76
    { hint: "Shaded cells must never touch by a side.",
      set: [[87,2]] },
    // 77
    { hint: "Shaded cells must never touch by a side.",
      set: [[96,2]] },
    // 78
    { hint: "Shaded cells must never touch by a side.",
      set: [[94,2]] },
    // 79
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[93,1]] },
    // 80
    { hint: "Suppose D1 is a shaded cell.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 81
    { hint: "Suppose B1 is a shaded cell.\nThen A1 and C1 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 82
    { hint: "Suppose C4 is a shaded cell.\nThen C2 and B3 are white cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[32,2]] },
    // 83
    { hint: "Suppose A2 is a white cell.\nThen B3 and C2 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[10,1]] },
    // 84
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 85
    { hint: "Suppose C1 is a shaded cell.\nThen C2 is a white cell, since shaded cells must never touch by a side.\nThen B3 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 86
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
