// Buraitoraito, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uLi4wMi4uLi4wLi4uLjEwLi4uMS4xLi4wLi4uLi4xMi4uIn19',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[4,2],[3,2],[2,2],[1,2],[0,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[10,2],[9,2],[8,2],[7,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[20,2],[14,2],[25,2],[24,2],[27,2],[28,2],[29,2]] },
    // 4
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[34,1],[35,1]] },
    // 5
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[22,2],[15,2],[13,2],[12,2]] },
    // 6
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[18,1],[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
