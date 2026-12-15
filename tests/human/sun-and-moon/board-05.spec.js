// Sun and Moon, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sun-and-moon', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3VuLWFuZC1tb29uIiwiZCI6eyJuIjo5LCJnIjoiLi4uLi4uMi4uMC4uLi4uLi4uNi44MC4uLi4uLi4uLi4wLi4uLi4uLi4uMC4uLi4uLi4uLi4wLi4uLjIuLi4uLi4uLjIuLi4uLi4uLi4xLi4uIn19',
  steps: [
    // 1
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[0,3]] },
    // 2
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[1,1]] },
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
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[7,2]] },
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
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[13,2]] },
    // 13
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[14,1]] },
    // 14
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[15,1]] },
    // 15
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[16,1]] },
    // 16
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[17,1]] },
    // 17
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[19,2]] },
    // 18
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[22,3]] },
    // 19
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[23,1]] },
    // 20
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[24,1]] },
    // 21
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[25,1]] },
    // 22
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[26,1]] },
    // 23
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[27,2]] },
    // 24
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[28,1]] },
    // 25
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[29,3]] },
    // 26
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[30,1]] },
    // 27
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[31,1]] },
    // 28
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[33,1]] },
    // 29
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[34,1]] },
    // 30
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[35,1]] },
    // 31
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[36,1]] },
    // 32
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[37,1]] },
    // 33
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[38,2]] },
    // 34
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[39,3]] },
    // 35
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[40,1]] },
    // 36
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[41,1]] },
    // 37
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[43,1]] },
    // 38
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[44,1]] },
    // 39
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[45,1]] },
    // 40
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[46,1]] },
    // 41
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[47,1]] },
    // 42
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[48,2]] },
    // 43
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[49,1]] },
    // 44
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[50,3]] },
    // 45
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[51,1]] },
    // 46
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[52,1]] },
    // 47
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[54,1]] },
    // 48
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[55,1]] },
    // 49
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[56,1]] },
    // 50
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[57,1]] },
    // 51
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[59,2]] },
    // 52
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[60,3]] },
    // 53
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[61,1]] },
    // 54
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[62,1]] },
    // 55
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[63,1]] },
    // 56
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[64,1]] },
    // 57
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[65,1]] },
    // 58
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[66,1]] },
    // 59
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[68,1]] },
    // 60
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[69,2]] },
    // 61
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[70,1]] },
    // 62
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[71,3]] },
    // 63
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[72,1]] },
    // 64
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[73,1]] },
    // 65
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[74,1]] },
    // 66
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[75,1]] },
    // 67
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[76,1]] },
    // 68
    { hint: "This cell must be empty: anything else breaks a row, a column or a planet's light.",
      set: [[78,1]] },
    // 69
    { hint: "This cell must be a cloud: anything else breaks a row, a column or a planet's light.",
      set: [[79,3]] },
    // 70
    { hint: "This cell must be a star: anything else breaks a row, a column or a planet's light.",
      set: [[80,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
