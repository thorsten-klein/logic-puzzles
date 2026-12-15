// Rukkuea, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4wLi4uLi4uLi4uLjUuMy4yMS4uLi4uLi4yLi4uLi4uLi4wMC4wMS4uLi4uLi4uMC4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[1,2],[8,2],[0,2],[2,2]] },
    // 2
    { hint: "This 5 needs more shaded cells in its plus shape.",
      set: [[12,1],[5,1],[19,1],[11,1],[13,1]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[34,2],[27,2],[41,2],[33,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[35,2],[28,2],[42,2],[36,2]] },
    // 5
    { hint: "This 0 already has its shaded cells.",
      set: [[37,2],[30,2],[44,2],[38,2]] },
    // 6
    { hint: "This 0 already has its shaded cells.",
      set: [[47,2],[40,2],[46,2],[48,2]] },
    // 7
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[4,1]] },
    // 8
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[6,1]] },
    // 9
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[18,1]] },
    // 10
    { hint: "This 1 already has its shaded cells.",
      set: [[17,2],[10,2],[24,2],[16,2]] },
    // 11
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[3,2]] },
    // 12
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[20,1]] },
    // 13
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[26,2]] },
    // 14
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[25,2]] },
    // 15
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[32,1]] },
    // 16
    { hint: "Suppose D5 is a shaded cell.\nThen D7 and E6 are white cells, since this 1 already has its shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 17
    { hint: "Suppose E6 is a shaded cell.\nThen D7 is a white cell, since this 1 already has its shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[39,2]] },
    // 18
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[45,1]] },
    // 19
    { hint: "Suppose B7 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 20
    { hint: "Suppose A4 is a white cell.\nThen A3, A2 and B3 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 21
    { hint: "Suppose B5 is a shaded cell.\nThen B4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[29,2]] },
    // 22
    { hint: "Suppose A3 is a white cell.\nThen A2 and B3 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nThen B4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 23
    { hint: "Suppose A2 is a shaded cell.\nThen B3 is a white cell, since this 3 already has its shaded cells.\nThen C2 and C4 are shaded cells, since this 2 needs more shaded cells in its plus shape.\nThen B4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 24
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[15,1]] },
    // 25
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[22,1]] },
    // 26
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[23,2]] },
    // 27
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
