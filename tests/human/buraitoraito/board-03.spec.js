// Buraitoraito, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDQxLi4uLi4uLi4xLjAuLi4uLi4uMzAuLi4uMzAwLi4yLi4uLjIwLi4uLjIwMi4uLi4uLjEuLi4uLi4uLi4wLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[8,2],[16,2],[24,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[5,2],[12,2],[14,2],[15,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[6,2],[30,2],[23,2]] },
    // 4
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[20,2],[4,2],[36,2]] },
    // 5
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[19,1],[18,1],[17,1]] },
    // 6
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[10,2],[26,2],[34,2],[42,2],[50,2],[58,2],[3,2],[7,2]] },
    // 7
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[9,2]] },
    // 8
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[35,1],[25,1]] },
    // 9
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[31,2]] },
    // 10
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[33,1]] },
    // 11
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[40,2],[48,2],[56,2]] },
    // 12
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[46,2],[54,2],[39,2]] },
    // 13
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[61,2],[60,2],[59,2],[57,2],[63,2]] },
    // 14
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[53,1],[47,1]] },
    // 15
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[51,2],[49,2],[55,2]] },
    // 16
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
