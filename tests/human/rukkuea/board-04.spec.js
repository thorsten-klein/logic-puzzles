// Rukkuea, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAuLjEuLi4uLi4uLjAuMC4uMS4uLi4uLi4uLi4uLi4wLi4uLjAxMC4uNC4yLi4uLi4uMi4uMzMyLjExLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[0,2],[8,2],[1,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[12,2],[4,2],[20,2],[11,2],[13,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[14,2],[6,2],[22,2],[15,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[31,2],[23,2],[39,2],[30,2]] },
    // 5
    { hint: "This 0 already has its shaded cells.",
      set: [[36,2],[28,2],[44,2],[35,2],[37,2]] },
    // 6
    { hint: "This 0 already has its shaded cells.",
      set: [[38,2],[46,2]] },
    // 7
    { hint: "Suppose G7 is a white cell.\nThen G8, F7 and H7 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen F8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen F6 and E7 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen F4 is a white cell, since this 1 already has its shaded cells.\nNow a rule is broken.\nThat is not possible, so G7 must be a shaded cell.",
      set: [[54,1]] },
    // 8
    { hint: "Suppose F4 is a white cell.\nThen F6 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen F7 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen G8 and H7 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen H6 and H8 are white cells, since this 2 already has its shaded cells.\nThen F8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen E7 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nNow a rule is broken.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[29,1]] },
    // 9
    { hint: "This 1 already has its shaded cells.",
      set: [[45,2]] },
    // 10
    { hint: "Suppose F3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 11
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose F7 is a white cell.\nThen F8 and E7 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen G8 and H7 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen H6 and H8 are white cells, since this 2 already has its shaded cells.\nThen E8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow a rule is broken.\nThat is not possible, so F7 must be a shaded cell.",
      set: [[53,1]] },
    // 13
    { hint: "Suppose H8 is a shaded cell.\nThen H7 and H6 are white cells, since this 2 already has its shaded cells.\nThen G8 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen F8 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nThen E7 is a white cell, since this 3 already has its shaded cells.\nThen E8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow a rule is broken.\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 14
    { hint: "Suppose A6 is a white cell.\nThen B6, B5, B7 and C6 are shaded cells, since this 4 needs more shaded cells in its plus shape.\nThen C7, C8 and D7 are white cells, since this 2 already has its shaded cells.\nThen B8 and A8 are white cells, since this 1 already has its shaded cells.\nThen D8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen D6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen A5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen C5 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow a rule is broken.\nThat is not possible, so A6 must be a shaded cell.",
      set: [[40,1]] },
    // 15
    { hint: "Suppose C8 is a shaded cell.\nThen B8, B7 and A8 are white cells, since this 1 already has its shaded cells.\nThen C7 and D8 are white cells, since this 1 already has its shaded cells.\nThen B6, B5 and C6 are shaded cells, since this 4 needs more shaded cells in its plus shape.\nThen D7 is a white cell, since this 2 already has its shaded cells.\nThen D6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen A5 and C5 are shaded cells, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow a rule is broken.\nThat is not possible, so C8 must be a white cell.",
      set: [[58,2]] },
    // 16
    { hint: "Suppose B5 is a white cell.\nThen B6, B7 and C6 are shaded cells, since this 4 needs more shaded cells in its plus shape.\nThen C7 and D7 are white cells, since this 2 already has its shaded cells.\nThen B8 and A8 are white cells, since this 1 already has its shaded cells.\nThen D8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen D6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen A5 and C5 are white cells, since shaded areas are squares. This cell would make an L shape.\nThen A7 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow a rule is broken.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[33,1]] },
    // 17
    { hint: "Suppose A5 is a white cell.\nThen B6 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen B7 and C6 are shaded cells, since this 4 needs more shaded cells in its plus shape.\nThen C7 and D7 are white cells, since this 2 already has its shaded cells.\nThen B8 and A8 are white cells, since this 1 already has its shaded cells.\nThen D8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen D6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen C5 and A7 are white cells, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[32,1]] },
    // 18
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[41,1]] },
    // 19
    { hint: "Suppose D7 is a white cell.\nThen D6 and C6 are shaded cells, since this 2 needs more shaded cells in its plus shape.\nThen B7 is a white cell, since this 4 already has its shaded cells.\nThen C7 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen B8 and D8 are white cells, since this 1 already has its shaded cells.\nThen A8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen C5 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow a rule is broken.\nThat is not possible, so D7 must be a shaded cell.",
      set: [[51,1]] },
    // 20
    { hint: "Suppose C7 is a shaded cell.\nThen C6 and B7 are white cells, since this 2 already has its shaded cells.\nThen B8 and D8 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at B6: This 4 already has its shaded cells.\nThat is not possible, so C7 must be a white cell.",
      set: [[50,2]] },
    // 21
    { hint: "Suppose C5 is a white cell.\nThen C6 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen B7 is a shaded cell, since this 4 needs more shaded cells in its plus shape.\nThen D6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen B8 and A8 are white cells, since this 1 already has its shaded cells.\nThen D8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen A7 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nThen E7 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen F8 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen E8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen G8 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nThen H7 is a white cell, since this 3 already has its shaded cells.\nThen H6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[34,1]] },
    // 22
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[42,1]] },
    // 23
    { hint: "This 4 already has its shaded cells.",
      set: [[49,2]] },
    // 24
    { hint: "This 2 already has its shaded cells.",
      set: [[43,2]] },
    // 25
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[48,2]] },
    // 26
    { hint: "Suppose A4 is a white cell.\nThen B4 and C4 are white cells, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[24,1]] },
    // 27
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[25,1]] },
    // 28
    { hint: "This 1 already has its shaded cells.",
      set: [[17,2],[9,2],[16,2],[18,2]] },
    // 29
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[26,1]] },
    // 30
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[27,2]] },
    // 31
    { hint: "Suppose H6 is a white cell.\nThen H7 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen G8 is a white cell, since this 3 already has its shaded cells.\nThen F8 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen E7 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen E8 and D8 are white cells, since shaded areas are squares. This cell would make an L shape.\nThen B8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen A8 is a white cell, since this 1 already has its shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a shaded cell.",
      set: [[47,1]] },
    // 32
    { hint: "This 2 already has its shaded cells.",
      set: [[55,2]] },
    // 33
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[62,1]] },
    // 34
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[61,1]] },
    // 35
    { hint: "This 3 already has its shaded cells.",
      set: [[52,2]] },
    // 36
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[60,2]] },
    // 37
    { hint: "Suppose H1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 38
    { hint: "Suppose A8 is a shaded cell.\nThen B8 is a white cell, since this 1 already has its shaded cells.\nThen D8 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[56,2]] },
    // 39
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[57,1]] },
    // 40
    { hint: "This 1 already has its shaded cells.",
      set: [[59,2]] },
    // 41
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[19,2]] },
    // 42
    { hint: "Suppose C1 is a white cell.\nThen D1 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
