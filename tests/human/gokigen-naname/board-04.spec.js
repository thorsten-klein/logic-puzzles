// Gokigen Naname, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjksImMiOjksImciOiIuLjIuLi4uLjEwMC4uLjE0Li4uLi4yMjIuMjEuMS4xMi4xMzEzLjEyMS4xLi4yLi4zMDAuLjIxLjIyMS4xLjIyMzIxLi4uLjIuLjEuLi4zMDAuLi4yLjMyLi4uLjIuLi4uLjIuIn19',
  steps: [
    // 1
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[1,2]] },
    // 2
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[2,1]] },
    // 3
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[8,1]] },
    // 4
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[7,1]] },
    // 5
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[9,2]] },
    // 6
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[0,1]] },
    // 7
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[5,2],[13,2]] },
    // 8
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[4,1],[14,1]] },
    // 9
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[22,2]] },
    // 10
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[23,1]] },
    // 11
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[24,2]] },
    // 12
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[15,1]] },
    // 13
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[35,2]] },
    // 14
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[26,1]] },
    // 15
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[16,2]] },
    // 16
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[17,1],[25,1]] },
    // 17
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[34,1]] },
    // 18
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[44,1]] },
    // 19
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[43,1]] },
    // 20
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[45,2]] },
    // 21
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[36,1]] },
    // 22
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[27,1]] },
    // 23
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[18,1]] },
    // 24
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[10,2]] },
    // 25
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[19,1]] },
    // 26
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[11,2]] },
    // 27
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[20,1]] },
    // 28
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[12,2]] },
    // 29
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[3,2]] },
    // 30
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[21,1]] },
    // 31
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[28,1]] },
    // 32
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[30,2]] },
    // 33
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[29,1]] },
    // 34
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[31,2]] },
    // 35
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[32,2]] },
    // 36
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[33,2]] },
    // 37
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[38,2]] },
    // 38
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[37,1]] },
    // 39
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[53,2]] },
    // 40
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[52,1]] },
    // 41
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[54,2]] },
    // 42
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[62,2]] },
    // 43
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[71,1]] },
    // 44
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[72,2]] },
    // 45
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[63,1]] },
    // 46
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[55,2]] },
    // 47
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[64,1]] },
    // 48
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[74,2]] },
    // 49
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[73,1]] },
    // 50
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[80,2]] },
    // 51
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[79,1]] },
    // 52
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[6,1]] },
    // 53
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[42,2]] },
    // 54
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[51,2]] },
    // 55
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[50,2],[60,2]] },
    // 56
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[41,2]] },
    // 57
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[40,2]] },
    // 58
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[39,2],[49,2]] },
    // 59
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[48,1]] },
    // 60
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[47,1]] },
    // 61
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[59,1]] },
    // 62
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[58,1]] },
    // 63
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[57,1]] },
    // 64
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[56,1]] },
    // 65
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[46,2]] },
    // 66
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[67,2]] },
    // 67
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[66,1]] },
    // 68
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[76,2]] },
    // 69
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[75,1]] },
    // 70
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[65,1]] },
    // 71
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[70,1]] },
    // 72
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[61,1]] },
    // 73
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[69,2]] },
    // 74
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[78,2]] },
    // 75
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[77,2]] },
    // 76
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[68,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
