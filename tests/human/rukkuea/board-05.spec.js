// Rukkuea, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLjExLjEuLi4wLi4uMzMuMC4wLi4uLi4uLjAxLi4uMS4zLi4uMS4uLi4uLi4wLjEuMS4yLjEwLi4uLi4xMS4uLi4yLjEuMS4uLjMuMS4xLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[10,2],[1,2],[19,2],[9,2],[11,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[17,2],[8,2],[26,2],[16,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[28,2],[18,2],[20,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[27,2],[36,2]] },
    // 5
    { hint: "This 0 already has its shaded cells.",
      set: [[46,2],[37,2],[55,2],[45,2],[47,2]] },
    // 6
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[29,1]] },
    // 7
    { hint: "This 1 already has its shaded cells.",
      set: [[38,2],[39,2]] },
    // 8
    { hint: "This 0 already has its shaded cells.",
      set: [[64,2],[54,2],[56,2]] },
    // 9
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[63,1]] },
    // 10
    { hint: "Suppose A9 is a shaded cell.\nThen B9 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a white cell.",
      set: [[72,2]] },
    // 11
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 12
    { hint: "Suppose F2 is a white cell.\nThen G2, G1 and G3 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow a rule is broken at G1: This 1 already has its shaded cells.\nThat is not possible, so F2 must be a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose G3 is a white cell.\nThen G2 and G1 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow a rule is broken at G1: This 1 already has its shaded cells.\nThat is not possible, so G3 must be a shaded cell.",
      set: [[24,1]] },
    // 14
    { hint: "Suppose F3 is a white cell.\nThen G2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen F1 and E2 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen G1 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nNow a rule is broken at E1: This 1 already has its shaded cells.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[23,1]] },
    // 15
    { hint: "This 1 already has its shaded cells.",
      set: [[32,2],[41,2],[31,2],[33,2]] },
    // 16
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[15,1]] },
    // 17
    { hint: "This 1 already has its shaded cells.",
      set: [[6,2],[5,2],[7,2]] },
    // 18
    { hint: "This 3 already has its shaded cells.",
      set: [[13,2]] },
    // 19
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[22,2]] },
    // 20
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[25,2]] },
    // 21
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[34,1],[43,1],[35,1]] },
    // 22
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[42,2]] },
    // 23
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[44,1]] },
    // 24
    { hint: "Suppose D4 is a shaded cell.\nThen D3 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[30,2]] },
    // 25
    { hint: "Suppose C1 is a shaded cell.\nThen D1, D2 and E1 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at E1: This 1 already has its shaded cells.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 26
    { hint: "Suppose D2 is a shaded cell.\nThen D1 and E1 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at E1: This 1 already has its shaded cells.\nThat is not possible, so D2 must be a white cell.",
      set: [[12,2]] },
    // 27
    { hint: "Suppose I6 is a shaded cell.\nThen H6, H7 and G6 are white cells, since this 2 already has its shaded cells.\nThen I7 and I8 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken.\nThat is not possible, so I6 must be a white cell.",
      set: [[53,2]] },
    // 28
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[52,2]] },
    // 29
    { hint: "Suppose H8 is a shaded cell.\nThen H7, G7 and I7 are white cells, since this 1 already has its shaded cells.\nThen I8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen G8, G9 and F8 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at I8: This 1 already has its shaded cells.\nThat is not possible, so H8 must be a white cell.",
      set: [[70,2]] },
    // 30
    { hint: "Suppose C9 is a white cell.\nThen D9, D8 and E9 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen F9, F8 and G9 are white cells, since this 1 already has its shaded cells.\nThen E8 and E7 are white cells, since this 2 already has its shaded cells.\nThen C8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow a rule is broken.\nThat is not possible, so C9 must be a shaded cell.",
      set: [[74,1]] },
    // 31
    { hint: "Suppose G7 is a shaded cell.\nThen H7 and I7 are white cells, since this 1 already has its shaded cells.\nThen I8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen G8, G9 and F8 are white cells, since this 1 already has its shaded cells.\nThen I9 is a white cell, since this 1 already has its shaded cells.\nThen H9 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen G6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen F6, F7 and E6 are white cells, since this 1 already has its shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[60,2]] },
    // 32
    { hint: "Suppose I8 is a shaded cell.\nThen I7 and H7 are white cells, since this 1 already has its shaded cells.\nThen I9 is a white cell, since this 1 already has its shaded cells.\nThen G6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nNow a rule is broken at H7: This 1 already has its shaded cells.\nThat is not possible, so I8 must be a white cell.",
      set: [[71,2]] },
    // 33
    { hint: "Suppose D8 is a white cell.\nThen D9 and E9 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen F9, F8 and G9 are white cells, since this 1 already has its shaded cells.\nThen G8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen C8 and E8 are white cells, since shaded areas are squares. This cell would make an L shape.\nThen E7 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a shaded cell.",
      set: [[66,1]] },
    // 34
    { hint: "Suppose E8 is a shaded cell.\nThen E7, E9 and F8 are white cells, since this 2 already has its shaded cells.\nThen D9 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen D7 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen C8 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nThen B9 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow a rule is broken.\nThat is not possible, so E8 must be a white cell.",
      set: [[67,2]] },
    // 35
    { hint: "Suppose B9 is a shaded cell.\nThen C8 and D9 are white cells, since shaded areas are squares. This cell would make an L shape.\nThen E9 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen F9, F8 and G9 are white cells, since this 1 already has its shaded cells.\nThen E7 is a white cell, since this 2 already has its shaded cells.\nThen G8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a white cell.",
      set: [[73,2]] },
    // 36
    { hint: "Suppose C8 is a white cell.\nThen D9 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen E9 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen F9, F8 and G9 are white cells, since this 1 already has its shaded cells.\nThen E7 is a white cell, since this 2 already has its shaded cells.\nThen G8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be a shaded cell.",
      set: [[65,1]] },
    // 37
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[57,2]] },
    // 38
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[75,1]] },
    // 39
    { hint: "This 3 already has its shaded cells.",
      set: [[76,2]] },
    // 40
    { hint: "Suppose G6 is a shaded cell.\nThen F6, F7 and E6 are white cells, since this 1 already has its shaded cells.\nThen H7 is a white cell, since this 2 already has its shaded cells.\nThen I7 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen I9 is a white cell, since this 1 already has its shaded cells.\nThen D6 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[51,2]] },
    // 41
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[61,1]] },
    // 42
    { hint: "This 1 already has its shaded cells.",
      set: [[62,2]] },
    // 43
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[80,1]] },
    // 44
    { hint: "This 1 already has its shaded cells.",
      set: [[79,2],[78,2]] },
    // 45
    { hint: "Suppose F6 is a shaded cell.\nThen F7 and E6 are white cells, since this 1 already has its shaded cells.\nThen D6 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[50,2]] },
    // 46
    { hint: "Suppose E7 is a shaded cell.\nThen F8 is a white cell, since this 2 already has its shaded cells.\nThen G8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen F9 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[58,2]] },
    // 47
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[68,1]] },
    // 48
    { hint: "This 1 already has its shaded cells.",
      set: [[69,2]] },
    // 49
    { hint: "This 1 already has its shaded cells.",
      set: [[77,2]] },
    // 50
    { hint: "Suppose D6 is a shaded cell.\nThen E6 is a white cell, since this 1 already has its shaded cells.\nThen F7 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[48,2]] },
    // 51
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[49,1]] },
    // 52
    { hint: "This 1 already has its shaded cells.",
      set: [[59,2]] },
    // 53
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[40,2]] },
    // 54
    { hint: "Suppose D1 is a white cell.\nThen E1 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
