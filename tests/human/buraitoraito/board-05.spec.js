// Buraitoraito, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIuLi4uMy4yLi4uLi4uMC4yLi4uMy4uMi4uLi4uNC4uLi4uLjUxMS4yMjIuMDIuLi4uLi4yLjQuLi40My4uLi4uLi4uLi4uLjAzLi40Li4yLjQuLi4yLi4zLi4uLi4uLjIuLjAwIn19',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[3,2],[23,2],[33,2],[12,2],[11,2],[10,2],[14,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[42,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[61,2],[81,2],[91,2],[70,2]] },
    // 4
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[50,1],[52,1]] },
    // 5
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[88,2],[97,2],[96,2]] },
    // 6
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[89,2],[79,2],[69,2],[59,2],[49,2]] },
    // 7
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[29,1],[38,1]] },
    // 8
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[27,2],[17,2],[7,2],[47,2]] },
    // 9
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[48,1],[68,1]] },
    // 10
    { hint: "Suppose H7 is an empty cell.\nThen H8, G6, F6 and E6 are stars, since this 4 needs a star in every open cell it sees.\nThen G8 is an empty cell, since this 2 already sees 2 stars. The other cells it sees are empty.\nThen G9 and F9 are stars, since this 3 needs a star in every open cell it sees.\nNow a rule is broken at G4: This 1 already sees 1 star. The other cells it sees are empty.\nThat is not possible, so H7 must be a star.",
      set: [[67,1]] },
    // 11
    { hint: "Suppose H8 is an empty cell.\nThen G6, F6 and E6 are stars, since this 4 needs a star in every open cell it sees.\nThen G8 is a star, since this 2 needs a star in every open cell it sees.\nThen G9 and F9 are stars, since this 3 needs a star in every open cell it sees.\nNow a rule is broken at G4: This 1 already sees 1 star. The other cells it sees are empty.\nThat is not possible, so H8 must be a star.",
      set: [[77,1]] },
    // 12
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[76,2]] },
    // 13
    { hint: "Suppose A7 is an empty cell.\nThen A10, C9 and D9 are stars, since this 4 needs a star in every open cell it sees.\nThen E8, E7, E6, E10, F9 and G9 are empty cells, since this 2 already sees 2 stars. The other cells it sees are empty.\nNow a rule is broken at H9: This 3 already sees 3 stars. The other cells it sees are empty.\nThat is not possible, so A7 must be a star.",
      set: [[60,1]] },
    // 14
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[30,2],[20,2],[0,2]] },
    // 15
    { hint: "Suppose B4 is an empty cell.\nThen B3 and B1 are stars, since this 2 needs a star in every open cell it sees.\nThen C1, C4, C7, E3, F3 and G3 are empty cells, since this 2 already sees 2 stars. The other cells it sees are empty.\nNow a rule is broken at F4: This 5 already sees 5 stars. The other cells it sees are empty.\nThat is not possible, so B4 must be a star.",
      set: [[31,1]] },
    // 16
    { hint: "Suppose A10 is an empty cell.\nThen C9 and D9 are stars, since this 4 needs a star in every open cell it sees.\nThen E8, E7, E6, E10, F9 and G9 are empty cells, since this 2 already sees 2 stars. The other cells it sees are empty.\nNow a rule is broken at H9: This 3 already sees 3 stars. The other cells it sees are empty.\nThat is not possible, so A10 must be a star.",
      set: [[90,1]] },
    // 17
    { hint: "Suppose B1 is an empty cell.\nThen B3 is a star, since this 2 needs a star in every open cell it sees.\nThen C1, C4, C7, E3, F3 and G3 are empty cells, since this 2 already sees 2 stars. The other cells it sees are empty.\nThen F5, F6, F7 and E4 are stars, since this 5 needs a star in every open cell it sees.\nNow a rule is broken at E5: This 2 already sees 2 stars. The other cells it sees are empty.\nThat is not possible, so B1 must be a star.",
      set: [[1,1]] },
    // 18
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose C1 is a star.\nThen C4, C7, E3, F3 and G3 are empty cells, since this 2 already sees 2 stars. The other cells it sees are empty.\nThen F5, F6, F7 and E4 are stars, since this 5 needs a star in every open cell it sees.\nNow a rule is broken at E5: This 2 already sees 2 stars. The other cells it sees are empty.\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 20
    { hint: "Suppose E6 is a star.\nThen E4, E3, E7, E8, F5 and G5 are empty cells, since this 2 already sees 2 stars. The other cells it sees are empty.\nNow a rule is broken at E1: This 3 already sees 3 stars. The other cells it sees are empty.\nThat is not possible, so E6 must be an empty cell.",
      set: [[54,2]] },
    // 21
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[56,1],[55,1]] },
    // 22
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[26,2],[16,2],[46,2],[66,2],[86,2]] },
    // 23
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[9,1],[18,1]] },
    // 24
    { hint: "This 4 already sees 4 stars. The other cells it sees are empty.",
      set: [[8,2],[25,2],[24,2]] },
    // 25
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[34,1],[5,1]] },
    // 26
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[64,2],[74,2],[45,2]] },
    // 27
    { hint: "This 5 needs a star in every open cell it sees.",
      set: [[65,1],[32,1]] },
    // 28
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[62,2]] },
    // 29
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[85,1]] },
    // 30
    { hint: "This 4 already sees 4 stars. The other cells it sees are empty.",
      set: [[73,2]] },
    // 31
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[94,2],[93,2],[92,2]] },
    // 32
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[82,1]] },
    // 33
    { hint: "This 4 already sees 4 stars. The other cells it sees are empty.",
      set: [[83,2]] },
    // 34
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
