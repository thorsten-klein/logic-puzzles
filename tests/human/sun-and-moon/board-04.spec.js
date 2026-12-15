// Sun and Moon, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sun-and-moon', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3VuLWFuZC1tb29uIiwiZCI6eyJuIjo4LCJnIjoiLi4uLi4uLi4uLi4uLi4uLi4uMDYuLi5jLi4uLi4uYy4uLi4uMS4uLi4uLi4uNi4uLi4zLi4uLi4uMy4uLi4uLiJ9fQ',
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
      set: [[3,1]] },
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
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[7,1]] },
    // 9
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[8,1]] },
    // 10
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[9,2]] },
    // 11
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[10,1]] },
    // 12
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[11,1]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[13,3]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[14,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[15,1]] },
    // 17
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[16,3]] },
    // 18
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[17,1]] },
    // 19
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[20,2]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[21,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[22,1]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[24,1]] },
    // 23
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[25,1]] },
    // 24
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[26,3]] },
    // 25
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[27,2]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[28,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[29,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[31,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[32,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[33,1]] },
    // 31
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[34,2]] },
    // 32
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[35,3]] },
    // 33
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[37,1]] },
    // 34
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[38,1]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[39,1]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[40,1]] },
    // 37
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[41,1]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[42,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[43,1]] },
    // 40
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[44,3]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[46,1]] },
    // 42
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[47,2]] },
    // 43
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[48,1]] },
    // 44
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[49,1]] },
    // 45
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[51,1]] },
    // 46
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[52,1]] },
    // 47
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[53,1]] },
    // 48
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[54,2]] },
    // 49
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[55,3]] },
    // 50
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[56,1]] },
    // 51
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[58,1]] },
    // 52
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[59,1]] },
    // 53
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[60,1]] },
    // 54
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[61,2]] },
    // 55
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[62,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
