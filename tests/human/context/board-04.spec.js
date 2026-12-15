// Context, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAwLi4uMS4uLi4uLjEuMi4xMjAuLjEyLi4uMTEuLjEuLjEuMjEwLi4uLi4yLjAuLjEuMS4uLjEyLi4yLi4yMC4uLi4uMi4uLi4uMS4xLjEuLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nThen B1 and A2 are white cells, since shaded cells must never touch by a side.\nThen B2 is a white cell, since this shaded 0 needs exactly 0 shaded corner neighbours.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[9,2],[1,2]] },
    // 3
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[10,2],[2,2]] },
    // 4
    { hint: "Suppose B3 is a shaded cell.\nThen A3, C3 and B4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[19,2]] },
    // 5
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[27,2]] },
    // 6
    { hint: "Suppose I6 is a shaded cell.\nThen I5, H6 and I7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so I6 must be a white cell.",
      set: [[53,2]] },
    // 7
    { hint: "Suppose A7 is a shaded cell.\nThen A6, B7 and A8 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A7 must be a white cell.",
      set: [[54,2]] },
    // 8
    { hint: "Suppose I8 is a shaded cell.\nThen I7, H8 and I9 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so I8 must be a white cell.",
      set: [[71,2]] },
    // 9
    { hint: "Suppose C5 is a shaded cell.\nThen C4, B5, D5 and C6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C5 must be a white cell.",
      set: [[38,2]] },
    // 10
    { hint: "Suppose H1 is a shaded cell.\nThen G1, I1 and H2 are white cells, since shaded cells must never touch by a side.\nThen H3, G2 and I2 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 11
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[17,2]] },
    // 12
    { hint: "Suppose H3 is a shaded cell.\nThen H2, G3, I3 and H4 are white cells, since shaded cells must never touch by a side.\nThen G2 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so H3 must be a white cell.",
      set: [[25,2]] },
    // 13
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[35,2]] },
    // 14
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[26,1]] },
    // 15
    { hint: "Suppose G3 is a shaded cell.\nThen G2, F3 and G4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G3 must be a white cell.",
      set: [[24,2]] },
    // 16
    { hint: "Suppose F2 is a shaded cell.\nThen F1, E2, G2 and F3 are white cells, since shaded cells must never touch by a side.\nThen E1 and G1 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so F2 must be a white cell.",
      set: [[14,2]] },
    // 17
    { hint: "Suppose B4 is a shaded cell.\nThen C4 and B5 are white cells, since shaded cells must never touch by a side.\nThen A3 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nThen A5 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen A6 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen B6 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B4 must be a white cell.",
      set: [[28,2]] },
    // 18
    { hint: "Suppose A3 is a white cell.\nThen A5 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen B5 and A6 are white cells, since shaded cells must never touch by a side.\nThen B6 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen C6 and B7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[18,1]] },
    // 19
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[36,2]] },
    // 20
    { hint: "Suppose B6 is a shaded cell.\nThen B5, A6, C6 and B7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[46,2]] },
    // 21
    { hint: "Suppose B7 is a shaded cell.\nThen C7 and B8 are white cells, since shaded cells must never touch by a side.\nThen A6 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nThen B5 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C4 and C6 are white cells, since this shaded 0 needs exactly 0 shaded corner neighbours.\nThen A8 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so B7 must be a white cell.",
      set: [[55,2]] },
    // 22
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[64,1],[56,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[65,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[63,2]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[73,2]] },
    // 28
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[45,1]] },
    // 29
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[37,2]] },
    // 30
    { hint: "Suppose D8 is a shaded cell.\nThen E8 and D9 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D8 must be a white cell.",
      set: [[66,2]] },
    // 31
    { hint: "Suppose E5 is a shaded cell.\nThen E4, D5, F5 and E6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E5 must be a white cell.",
      set: [[40,2]] },
    // 32
    { hint: "Suppose H5 is a shaded cell.\nThen H4, G5, I5 and H6 are white cells, since shaded cells must never touch by a side.\nThen H2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen G2 is a white cell, since shaded cells must never touch by a side.\nThen G1 and I1 are white cells, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so H5 must be a white cell.",
      set: [[43,2]] },
    // 33
    { hint: "Suppose D3 is a shaded cell.\nThen D2, C3, E3 and D4 are white cells, since shaded cells must never touch by a side.\nThen D1, C2 and E2 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen D5, C4 and E4 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[21,2]] },
    // 34
    { hint: "Suppose G1 is a shaded cell.\nThen F1 and G2 are white cells, since shaded cells must never touch by a side.\nThen E1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen F3 and E2 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen D2, E3 and F4 are white cells, since shaded cells must never touch by a side.\nThen D1 and C2 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 35
    { hint: "Suppose E3 is a shaded cell.\nThen E2, F3 and E4 are white cells, since shaded cells must never touch by a side.\nThen F1 and G2 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen E1 and H2 are white cells, since shaded cells must never touch by a side.\nThen I1 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen D2, D4 and C3 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[22,2]] },
    // 36
    { hint: "Suppose F4 is a shaded cell.\nThen F3, E4, G4 and F5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F4 must be a white cell.",
      set: [[32,2]] },
    // 37
    { hint: "Suppose C2 is a shaded cell.\nThen D2 and C3 are white cells, since shaded cells must never touch by a side.\nThen D1 and E2 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen D4 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C4, E4 and D5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[11,2]] },
    // 38
    { hint: "Suppose E4 is a white cell.\nThen E2 and F3 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nThen F1 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen G2 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen D1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[31,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 40
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[39,2],[29,2]] },
    // 41
    { hint: "Suppose E7 is a shaded cell.\nThen E6, F7 and E8 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E7 must be a white cell.",
      set: [[58,2]] },
    // 42
    { hint: "Suppose F8 is a shaded cell.\nThen F7, E8, G8 and F9 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F8 must be a white cell.",
      set: [[68,2]] },
    // 43
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[76,2]] },
    // 44
    { hint: "Suppose F6 is a shaded cell.\nThen F5, E6, G6 and F7 are white cells, since shaded cells must never touch by a side.\nThen D6 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[50,2]] },
    // 45
    { hint: "Suppose E8 is a white cell.\nThen E6 and F7 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen D6 and G7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E8 must be a shaded cell.",
      set: [[67,1]] },
    // 46
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[75,2],[77,2]] },
    // 47
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[74,1]] },
    // 48
    { hint: "Suppose A9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a white cell.",
      set: [[72,2]] },
    // 49
    { hint: "Suppose F5 is a shaded cell.\nThen G5 is a white cell, since shaded cells must never touch by a side.\nThen F7, E6 and G6 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen D6 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nNow a rule is broken.\nThat is not possible, so F5 must be a white cell.",
      set: [[41,2]] },
    // 50
    { hint: "Suppose G7 is a shaded cell.\nThen G6, F7, H7 and G8 are white cells, since shaded cells must never touch by a side.\nThen E6 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen D6 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G7 must be a white cell.",
      set: [[60,2]] },
    // 51
    { hint: "Suppose I7 is a shaded cell.\nThen H7 is a white cell, since shaded cells must never touch by a side.\nThen H6 and H8 are white cells, since this shaded 0 needs exactly 0 shaded corner neighbours.\nNow a rule is broken.\nThat is not possible, so I7 must be a white cell.",
      set: [[62,2]] },
    // 52
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[61,2]] },
    // 53
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[52,1],[70,1]] },
    // 54
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 55
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 56
    { hint: "Shaded cells must never touch by a side.",
      set: [[79,2]] },
    // 57
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[59,1]] },
    // 58
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[49,2]] },
    // 59
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[48,1]] },
    // 60
    { hint: "As a white cell this 1 could not be right, so it is shaded.",
      set: [[78,1]] },
    // 61
    { hint: "Suppose I9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a white cell.",
      set: [[80,2]] },
    // 62
    { hint: "Suppose G5 is a shaded cell.\nThen G4 is a white cell, since shaded cells must never touch by a side.\nThen H4 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen H2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen G2 is a white cell, since shaded cells must never touch by a side.\nThen I1 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen I5 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nNow a rule is broken.\nThat is not possible, so G5 must be a white cell.",
      set: [[42,2]] },
    // 63
    { hint: "Suppose D1 is a shaded cell.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nThen F1 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen E2 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen G2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen H2 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a white cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen I1 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen C3 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 64
    { hint: "Suppose D2 is a white cell.\nThen E2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E1 is a white cell, since shaded cells must never touch by a side.\nThen F1 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen G2 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen F3 is a white cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen H2 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen I1 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen C3 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen H4 is a white cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[12,1]] },
    // 65
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 66
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[20,2]] },
    // 67
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[4,1]] },
    // 68
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 69
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[23,1],[15,1]] },
    // 70
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 71
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[8,1]] },
    // 72
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
