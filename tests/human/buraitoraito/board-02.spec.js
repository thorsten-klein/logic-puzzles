// Buraitoraito, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDIuLi4uLjAuLjAuLi4uMS4uLi4uLi4uMS4uLi4xMDAyLi4uIn19',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[6,2],[12,2],[18,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[13,2],[19,2],[25,2],[8,2],[9,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[4,2],[16,2],[22,2],[28,2],[34,2],[11,2]] },
    // 4
    { hint: "Suppose F1 is a star.\nThen F4, F3, F6, D5 and C5 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at A5: This 1 already sees 1 star. The other cells it sees are empty.\nThat is not possible, so F1 must be an empty cell.",
      set: [[5,2]] },
    // 5
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[2,1],[3,1]] },
    // 6
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[21,2],[27,2],[33,2],[14,2],[17,2]] },
    // 7
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
