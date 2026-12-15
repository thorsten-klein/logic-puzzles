// Sun and Moon, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sun-and-moon', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3VuLWFuZC1tb29uIiwiZCI6eyJuIjo3LCJnIjoiLi4uLi4uLi4uLi4uLi4wLi4uLi4uLi44MS4uLi4uLi4uLi4uLi4uLi5jLi4xLjEuLiJ9fQ',
  steps: [
    // 1
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[0,2]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[2,1]] },
    // 4
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[3,3]] },
    // 5
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[4,1]] },
    // 6
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[5,1]] },
    // 7
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[6,1]] },
    // 8
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[7,3]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[8,1]] },
    // 10
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[10,2]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[11,1]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[13,1]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[15,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[16,1]] },
    // 17
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[17,1]] },
    // 18
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[18,3]] },
    // 19
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[19,2]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[20,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[21,1]] },
    // 22
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[22,2]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[25,1]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[26,1]] },
    // 25
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[27,3]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[28,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[29,1]] },
    // 28
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[30,3]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[31,1]] },
    // 30
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[32,2]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[33,1]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[34,1]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[35,1]] },
    // 34
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[36,3]] },
    // 35
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[37,2]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[38,1]] },
    // 37
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[39,1]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[40,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[42,1]] },
    // 40
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[43,1]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[45,1]] },
    // 42
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[47,3]] },
    // 43
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
