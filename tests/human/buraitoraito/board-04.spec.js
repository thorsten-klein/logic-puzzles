// Buraitoraito, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiLi4zLi4uMTEuLi4uMDEwMS4uLi4uLi4uLi4wMjEuLi4zLi4uLjIuLi4uLi4xMTIxMS4uNC4uMS4uNC4uLi4yMi4uLi4uMi4uLi4uMy4uLi4uIn19',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[3,2],[21,2],[30,2],[39,2],[11,2],[10,2],[9,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[5,2],[23,2]] },
    // 3
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[4,1]] },
    // 4
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[22,2],[31,2],[40,2],[49,2],[58,2],[67,2],[76,2]] },
    // 5
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[17,2],[8,2],[35,2],[25,2],[24,2],[20,2],[19,2],[18,2]] },
    // 6
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[0,1],[36,1]] },
    // 7
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[50,1]] },
    // 8
    { hint: "Suppose C5 is a star.\nThen C4 and B1 are empty cells, since this 3 already sees 3 stars. The other cells it sees are empty.\nNow a rule is broken at B4: This 1 needs a star in every open cell it sees. So C5 is an empty cell.",
      set: [[38,2]] },
    // 9
    { hint: "Suppose I6 is a star.\nThen H5, G5 and F5 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at B5: This 2 needs a star in every open cell it sees. So I6 is an empty cell.",
      set: [[53,2]] },
    // 10
    { hint: "Suppose H2 is a star.\nThen G4 and G5 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at G6: This 4 needs a star in every open cell it sees. So H2 is an empty cell.",
      set: [[16,2]] },
    // 11
    { hint: "Suppose H6 is an empty cell.\nThen G5, G4 and G7 are stars, since this 4 needs a star in every open cell it sees.\nNow a rule is broken at G2: This 1 already sees 1 star. The other cells it sees are empty. So H6 is a star.",
      set: [[52,1]] },
    // 12
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[34,2],[43,2],[61,2],[70,2],[79,2]] },
    // 13
    { hint: "Suppose F7 is an empty cell.\nThen D8, C7, B7 and G7 are stars, since this 4 needs a star in every open cell it sees.\nNow a rule is broken at A7: This 1 already sees 1 star. The other cells it sees are empty. So F7 is a star.",
      set: [[59,1]] },
    // 14
    { hint: "Suppose G7 is an empty cell.\nThen G5 and G4 are stars, since this 4 needs a star in every open cell it sees.\nNow a rule is broken at G2: This 1 already sees 1 star. The other cells it sees are empty. So G7 is a star.",
      set: [[60,1]] },
    // 15
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[71,2],[80,2]] },
    // 16
    { hint: "Suppose D8 is an empty cell.\nThen C7 and B7 are stars, since this 4 needs a star in every open cell it sees.\nNow a rule is broken at A7: This 1 already sees 1 star. The other cells it sees are empty. So D8 is a star.",
      set: [[66,1]] },
    // 17
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[78,2],[68,2],[65,2],[64,2]] },
    // 18
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[55,1],[73,1]] },
    // 19
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[56,2]] },
    // 20
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[72,1]] },
    // 21
    { hint: "This 3 already sees 3 stars. The other cells it sees are empty.",
      set: [[74,2],[77,2]] },
    // 22
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[29,1]] },
    // 23
    { hint: "This 3 already sees 3 stars. The other cells it sees are empty.",
      set: [[1,2]] },
    // 24
    { hint: "This 3 already sees 3 stars. The other cells it sees are empty.",
      set: [[41,2],[33,2]] },
    // 25
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
