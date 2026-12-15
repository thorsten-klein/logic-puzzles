// Buraitoraito, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMC4uLjEuLi4uLi4uMC4wLjAuMi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[8,2],[13,2],[18,2],[23,2],[2,2],[1,2],[0,2],[4,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[10,2],[5,2],[20,2],[16,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[12,2],[22,2]] },
    // 4
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[14,2],[9,2],[24,2]] },
    // 5
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[6,1]] },
    // 6
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
