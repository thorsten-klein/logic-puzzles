// Rukkuea, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLjAuLjEuLi4wMC4yLi4uLi4uMC4uMjAifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[3,2],[8,2],[2,2],[4,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[10,2],[5,2],[15,2],[11,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[6,2],[16,2],[12,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[20,2],[21,2]] },
    // 5
    { hint: "This 0 already has its shaded cells.",
      set: [[24,2],[19,2],[23,2]] },
    // 6
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[18,1],[22,1]] },
    // 7
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[17,2]] },
    // 8
    { hint: "Suppose C2 is a shaded cell.\nNow the square at C2 sees another square of the same size. So C2 is a white cell.",
      set: [[7,2]] },
    // 9
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[1,1]] },
    // 10
    { hint: "Suppose A1 is a shaded cell.\nNow the shaded area at A1 can not become a square. So A1 is a white cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since this 2 already has its shaded cells.\nNow the shaded area at D3 can not become a square. So D3 is a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
