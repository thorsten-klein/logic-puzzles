// Buraitoraito, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLjEuLjAwLi4uLi4uLjQwLi4uMzIuLi4xMS4uLi4uMS4uMy4xLjIuLi4uLi4zLjAuLi4uLi4uLi4xLi4uMTEuMCJ9fQ',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[12,2],[20,2],[28,2],[36,2],[3,2],[2,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[6,2],[7,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[22,2],[15,2]] },
    // 4
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[38,2],[54,2],[62,2],[45,2],[47,2]] },
    // 5
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[53,1]] },
    // 6
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[55,2],[39,2],[31,2]] },
    // 7
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[21,1]] },
    // 8
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[29,2]] },
    // 9
    { hint: "Suppose A1 is a star.\nThen A3, A2, A5, A6, A7, B4, C4 and D4 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at G4: This 1 needs a star in every open cell it sees. So A1 is an empty cell.",
      set: [[0,2]] },
    // 10
    { hint: "Suppose A2 is a star.\nThen A3, A5, A6, A7, B4, C4 and D4 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at G4: This 1 needs a star in every open cell it sees. So A2 is an empty cell.",
      set: [[8,2]] },
    // 11
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[11,1],[10,1],[9,1]] },
    // 12
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[17,2],[25,2]] },
    // 13
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[27,2]] },
    // 14
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[26,1]] },
    // 15
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[16,2],[32,2],[40,2],[48,2]] },
    // 16
    { hint: "Suppose E7 is a star.\nThen D8, C8 and B8 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at A8: This 1 needs a star in every open cell it sees. So E7 is an empty cell.",
      set: [[52,2]] },
    // 17
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[43,1],[42,1],[41,1]] },
    // 18
    { hint: "This 3 already sees 3 stars. The other cells it sees are empty.",
      set: [[34,2],[50,2],[58,2]] },
    // 19
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[51,2],[59,2]] },
    // 20
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
