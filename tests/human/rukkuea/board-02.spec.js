// Rukkuea, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uMy4uMDAuLi4uLi4uMS4xLi4uMC4uLi4uMC4zLjEuLi4yLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[5,2],[11,2],[4,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[6,2],[0,2],[12,2],[7,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[20,2],[14,2],[26,2],[19,2],[21,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[32,2],[25,2],[27,2]] },
    // 5
    { hint: "Suppose C2 is a white cell.\nThen C1, B1 and D1 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen D2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 6
    { hint: "This 1 already has its shaded cells.",
      set: [[13,2],[15,2]] },
    // 7
    { hint: "Suppose D1 is a white cell.\nThen C1 and B1 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow a rule is broken.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since this 3 already has its shaded cells.\nThen D2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[2,1]] },
    // 10
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[9,1]] },
    // 11
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[10,2]] },
    // 12
    { hint: "Suppose E4 is a white cell.\nThen E5, E6 and F5 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen D6 and F6 are white cells, since this 2 already has its shaded cells.\nThen F4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow a rule is broken.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 13
    { hint: "This 1 already has its shaded cells.",
      set: [[16,2],[17,2]] },
    // 14
    { hint: "Suppose E5 is a white cell.\nThen E6 and F5 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen F4 and F6 are white cells, since shaded areas are squares. This cell would make an L shape.\nThen D6 is a shaded cell, since this 2 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 15
    { hint: "Suppose F4 is a white cell.\nThen F5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nThen E6 is a shaded cell, since this 3 needs more shaded cells in its plus shape.\nThen D6 and F6 are white cells, since this 2 already has its shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 16
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[29,1]] },
    // 17
    { hint: "This 3 already has its shaded cells.",
      set: [[34,2]] },
    // 18
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[35,2]] },
    // 19
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[33,1]] },
    // 20
    { hint: "Suppose A6 is a shaded cell.\nThen A5 and B6 are white cells, since this 1 already has its shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 21
    { hint: "Suppose A5 is a white cell.\nThen B6 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
