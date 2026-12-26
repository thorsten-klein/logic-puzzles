// Buraitoraito, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMS4uLi4wLi4uLi4uLi4wLi4xLi4uMy4uMSJ9fQ',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[10,2],[15,2],[20,2],[6,2],[7,2],[8,2],[9,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[4,2],[19,2],[13,2],[12,2],[11,2]] },
    // 3
    { hint: "Suppose B1 is an empty cell.\nThen B4, C5 and D5 are stars, since this 3 needs a star in every open cell it sees.\nNow a rule is broken at C4: This 1 already sees 1 star. The other cells it sees are empty. So B1 is a star.",
      set: [[1,1]] },
    // 4
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[2,2],[3,2]] },
    // 5
    { hint: "Suppose B4 is an empty cell.\nThen C5 and D5 are stars, since this 3 needs a star in every open cell it sees.\nNow a rule is broken at E5: This 1 already sees 1 star. The other cells it sees are empty. So B4 is a star.",
      set: [[16,1]] },
    // 6
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[22,2],[18,2]] },
    // 7
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
