// Rukkuea, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4wLjAwLjEwLi4uLi4uLjMuLi4uLi4zLi4uMi4uMS4uMCJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[4,2],[10,2],[3,2],[5,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[6,2],[0,2],[12,2],[7,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[1,2],[13,2],[8,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[16,2],[9,2],[11,2]] },
    // 5
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[15,1]] },
    // 6
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[18,1],[24,1],[19,1]] },
    // 7
    { hint: "This 0 already has its shaded cells.",
      set: [[35,2],[29,2],[34,2]] },
    // 8
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[23,1],[28,1]] },
    // 9
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[25,1]] },
    // 10
    { hint: "This 3 already has its shaded cells.",
      set: [[31,2],[26,2]] },
    // 11
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[20,2]] },
    // 12
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[22,2]] },
    // 13
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[30,2]] },
    // 14
    { hint: "Suppose F3 is a shaded cell.\nNow the shaded area at F3 can not become a square. So F3 is a white cell.",
      set: [[17,2]] },
    // 15
    { hint: "Suppose C3 is a shaded cell.\nThen D4 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at C3 can not become a square. So C3 is a white cell.",
      set: [[14,2]] },
    // 16
    { hint: "Suppose D4 is a shaded cell.\nThen D5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at D3 can not become a square. So D4 is a white cell.",
      set: [[21,2]] },
    // 17
    { hint: "Suppose D5 is a shaded cell.\nThen D6 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at D5 can not become a square. So D5 is a white cell.",
      set: [[27,2]] },
    // 18
    { hint: "Suppose C6 is a white cell.\nThen D6 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the square at D3 sees another square of the same size. So C6 is a shaded cell.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
