// Sun and Moon, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sun-and-moon', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3VuLWFuZC1tb29uIiwiZCI6eyJuIjo0LCJnIjoiLi44Li42Li4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[3,3]] },
    // 4
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[4,3]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[6,1]] },
    // 6
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[7,2]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[8,1]] },
    // 8
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[9,2]] },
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
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[13,3]] },
    // 13
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[14,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
