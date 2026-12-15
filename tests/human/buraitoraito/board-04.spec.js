// Buraitoraito, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiLjAuLi4uLi4uMS4uMi4uLi4uLi40LjIuLjIuMDEuLi4uLi4wNC4uLjQuLi4uLjMuMjAuLi4wLi4yLjIuMy4uLi4uLi4zLi4uLjAuMC4uMC4uIn19',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[10,2],[19,2],[0,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[18,2]] },
    // 3
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[11,1]] },
    // 4
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[26,2],[17,2],[44,2],[34,2],[33,2],[32,2],[31,2],[30,2],[29,2]] },
    // 5
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[38,1],[47,1],[21,1]] },
    // 6
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[39,2],[13,2],[14,2],[15,2],[16,2]] },
    // 7
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[37,1]] },
    // 8
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[57,2],[66,2]] },
    // 9
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[50,2],[51,2],[52,2]] },
    // 10
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[62,2],[71,2],[80,2]] },
    // 11
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[65,2],[74,2],[55,2],[54,2]] },
    // 12
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[64,2],[72,2]] },
    // 13
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[45,1],[63,1]] },
    // 14
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[76,2],[77,2]] },
    // 15
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[67,1],[59,1]] },
    // 16
    { hint: "This 3 already sees 3 stars. The other cells it sees are empty.",
      set: [[41,2],[23,2],[69,2],[70,2]] },
    // 17
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[24,1]] },
    // 18
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[42,1],[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
