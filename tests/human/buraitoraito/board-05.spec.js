// Buraitoraito, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('buraitoraito', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiYnVyYWl0b3JhaXRvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIuLi4uMi4uLi4uLi4uLi4uLjEyMC4uMi4uMC4uLi4wMy4xLi4xLi4xLi4zLjIuLi4uLjIuLjEuLi4uLi4uLi4uLi4wLjQwLi4uMTAuMi4uLjMuLjIxLi4yLjI0Li4uLi4uNDMuIn19',
  steps: [
    // 1
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[9,2],[29,2]] },
    // 2
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[15,2],[5,2],[35,2],[45,2],[55,2],[65,2],[75,2],[85,2],[95,2],[24,2],[23,2],[26,2],[27,2],[28,2]] },
    // 3
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[20,2],[10,2],[0,2],[40,2]] },
    // 4
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[56,2],[46,2],[64,2],[63,2],[62,2],[61,2],[60,2],[67,2]] },
    // 5
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[59,2],[49,2],[79,2]] },
    // 6
    { hint: "This 0 sees no stars. Every cell it sees is empty.",
      set: [[54,2]] },
    // 7
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[70,1],[81,1],[82,1]] },
    // 8
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[72,2],[71,2]] },
    // 9
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[93,2]] },
    // 10
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[99,1],[88,1]] },
    // 11
    { hint: "This 4 needs a star in every open cell it sees.",
      set: [[91,1],[92,1],[94,1],[96,1]] },
    // 12
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[86,2]] },
    // 13
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[78,1]] },
    // 14
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[77,2]] },
    // 15
    { hint: "Suppose G1 is a star.\nThen G2, E4, H4 and I4 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at J4: This 1 needs a star in every open cell it sees. So G1 is an empty cell.",
      set: [[6,2]] },
    // 16
    { hint: "Suppose H1 is a star.\nThen H4, H5, H6, G2, E2, D2, C2 and B2 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at H9: This 2 needs a star in every open cell it sees. So H1 is an empty cell.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose B2 is a star.\nThen H4, H5, H6, G2, E2, D2 and C2 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at H9: This 2 needs a star in every open cell it sees. So B2 is an empty cell.",
      set: [[11,2]] },
    // 18
    { hint: "Suppose C2 is a star.\nThen H4, H5, H6, G2, E2 and D2 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at H9: This 2 needs a star in every open cell it sees. So C2 is an empty cell.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose B1 is a star.\nThen B3, B5, B6 and C4 are empty cells, since this 3 already sees 3 stars. The other cells it sees are empty.\nNow a rule is broken at C3: This 2 needs a star in every open cell it sees. So B1 is an empty cell.",
      set: [[1,2]] },
    // 20
    { hint: "Suppose C1 is an empty cell.\nThen C4 and B3 are stars, since this 2 needs a star in every open cell it sees.\nNow a rule is broken at B4: This 3 already sees 3 stars. The other cells it sees are empty. So C1 is a star.",
      set: [[2,1]] },
    // 21
    { hint: "Suppose D2 is a star.\nThen H4, H5, H6, G2 and E2 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at H9: This 2 needs a star in every open cell it sees. So D2 is an empty cell.",
      set: [[13,2]] },
    // 22
    { hint: "Suppose E2 is a star.\nThen H4, H5, H6 and G2 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at H9: This 2 needs a star in every open cell it sees. So E2 is an empty cell.",
      set: [[14,2]] },
    // 23
    { hint: "Suppose G2 is a star.\nThen H4, H5 and H6 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at H9: This 2 needs a star in every open cell it sees. So G2 is an empty cell.",
      set: [[16,2]] },
    // 24
    { hint: "Suppose E4 is a star.\nThen H4 and I4 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at J4: This 1 needs a star in every open cell it sees. So E4 is an empty cell.",
      set: [[34,2]] },
    // 25
    { hint: "Suppose B5 is a star.\nThen B3, B6 and C4 are empty cells, since this 3 already sees 3 stars. The other cells it sees are empty.\nNow a rule is broken at C3: This 2 needs a star in every open cell it sees. So B5 is an empty cell.",
      set: [[41,2]] },
    // 26
    { hint: "Suppose D5 is a star.\nThen C6, B6, H6 and I6 are empty cells, since this 1 already sees 1 star. The other cells it sees are empty.\nNow a rule is broken at A6: This 2 needs a star in every open cell it sees. So D5 is an empty cell.",
      set: [[43,2]] },
    // 27
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[47,1],[48,1]] },
    // 28
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[37,2],[57,2]] },
    // 29
    { hint: "This 1 needs a star in every open cell it sees.",
      set: [[38,1]] },
    // 30
    { hint: "This 2 already sees 2 stars. The other cells it sees are empty.",
      set: [[8,2],[58,2]] },
    // 31
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[3,1]] },
    // 32
    { hint: "This 1 already sees 1 star. The other cells it sees are empty.",
      set: [[32,2]] },
    // 33
    { hint: "This 2 needs a star in every open cell it sees.",
      set: [[21,1]] },
    // 34
    { hint: "This 3 already sees 3 stars. The other cells it sees are empty.",
      set: [[51,2]] },
    // 35
    { hint: "This 3 needs a star in every open cell it sees.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
