// Rukkuea, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLjIuLjEuMC4uLi4xLi4uLi4uLjAuLi4uMS4uLi41Li4xLi4uLi4xLjAwLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[8,2],[1,2],[15,2],[7,2],[9,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[21,2],[14,2],[28,2],[22,2]] },
    // 3
    { hint: "This 5 needs more shaded cells in its plus shape.",
      set: [[31,1],[24,1],[38,1],[30,1],[32,1]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[42,2],[35,2],[43,2]] },
    // 5
    { hint: "This 0 already has its shaded cells.",
      set: [[36,2],[44,2]] },
    // 6
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[23,1]] },
    // 7
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[29,2]] },
    // 8
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[25,1]] },
    // 9
    { hint: "This 1 already has its shaded cells.",
      set: [[26,2],[19,2],[33,2],[27,2]] },
    // 10
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[37,1]] },
    // 11
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[39,1]] },
    // 12
    { hint: "This 1 already has its shaded cells.",
      set: [[40,2],[47,2],[41,2]] },
    // 13
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[34,1]] },
    // 14
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[45,2]] },
    // 15
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[46,2]] },
    // 16
    { hint: "Suppose G7 is a shaded cell.\nNow the square at G5 sees another square of the same size. So G7 is a white cell.",
      set: [[48,2]] },
    // 17
    { hint: "Suppose G2 is a shaded cell.\nThen G1, G3 and F2 are white cells, since this 1 already has its shaded cells.\nNow the square at G2 sees another square of the same size. So G2 is a white cell.",
      set: [[13,2]] },
    // 18
    { hint: "Suppose G3 is a shaded cell.\nNow the square at G3 sees another square of the same size. So G3 is a white cell.",
      set: [[20,2]] },
    // 19
    { hint: "Suppose F1 is a white cell.\nThen G1 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the square at G1 sees another square of the same size. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 20
    { hint: "This 1 already has its shaded cells.",
      set: [[6,2]] },
    // 21
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[12,1]] },
    // 22
    { hint: "Suppose E1 is a white cell.\nThen E2 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at F1 can not become a square. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 23
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[11,1]] },
    // 24
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[18,2]] },
    // 25
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[17,2]] },
    // 26
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[16,2]] },
    // 27
    { hint: "Suppose D1 is a shaded cell.\nThen D2 and C1 are white cells, since this 2 already has its shaded cells.\nNow the shaded cells at D1, E1 and E2 can not become a square. So D1 is a white cell.",
      set: [[3,2]] },
    // 28
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[10,2]] },
    // 29
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
