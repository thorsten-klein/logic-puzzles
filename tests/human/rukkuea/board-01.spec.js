// Rukkuea, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEuMC4uLjAuLi4uLi4yLi4zLjExLi4uMC4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[2,2],[7,2],[1,2],[3,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[6,2],[11,2],[5,2]] },
    // 3
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[0,1]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[23,2],[18,2],[22,2],[24,2]] },
    // 5
    { hint: "Suppose A4 is a white cell.\nThen B4, B5 and C4 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen D3 and E4 are white cells, since this 1 already has its shaded cells.\nThen E3 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen C3 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen D2 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen E2 and A5 are white cells, since shaded areas are squares. This cell would make an L shape.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nThen B4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen B5 and C4 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen D3 and E4 are white cells, since this 1 already has its shaded cells.\nThen E3 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen A5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose B4 is a white cell.\nThen B5 and C4 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen D3 and E4 are white cells, since this 1 already has its shaded cells.\nThen E3 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen A5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 8
    { hint: "Suppose D3 is a shaded cell.\nThen C4 and E4 are white cells, since this 1 already has its shaded cells.\nThen E3 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen D2 and C3 are white cells, since this 2 already has its shaded cells.\nThen B5 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen E2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen A5 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose D2 is a white cell.\nThen C3 and E3 are shaded cells, since this 2 needs more shaded cells in its plus shape.\nThen E4 is a white cell, since this 1 already has its shaded cells.\nThen C4 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen B5 is a white cell, since this 3 already has its shaded cells.\nNow a rule is broken.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 10
    { hint: "Suppose E1 is a shaded cell.\nThen E2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 11
    { hint: "Suppose E2 is a shaded cell.\nThen E3 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen C3 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen E4 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen C4 is a white cell, since this 1 already has its shaded cells.\nThen B5 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen A5 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nThen E3 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nThen E4 is a white cell, since this 1 already has its shaded cells.\nThen C4 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nThen B5 is a white cell, since this 3 already has its shaded cells.\nThen A5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "This 2 already has its shaded cells.",
      set: [[14,2]] },
    // 14
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[19,1]] },
    // 15
    { hint: "This 1 already has its shaded cells.",
      set: [[17,2]] },
    // 16
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[21,1]] },
    // 17
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
