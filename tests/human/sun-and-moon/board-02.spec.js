// Sun and Moon, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sun-and-moon', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VuLWFuZC1tb29uIiwiZCI6eyJuIjo1LCJnIjoiLi4uMC4uLi4uNC4uLi4uLjMuLjEuLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[4,1]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[5,1]] },
    // 6
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[6,2]] },
    // 7
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[7,3]] },
    // 8
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[8,1]] },
    // 9
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[10,3]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[11,1]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[12,1]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[13,1]] },
    // 13
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[14,2]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[15,1]] },
    // 15
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[17,2]] },
    // 16
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[18,3]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[20,1]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[21,1]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[22,1]] },
    // 20
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[23,2]] },
    // 21
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
