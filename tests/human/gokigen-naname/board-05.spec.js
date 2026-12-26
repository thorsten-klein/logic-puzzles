// Gokigen Naname, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uMjExLi4uLi4uMC4uLjMzLi4zLjIuLi4zMi4xLi40LjAuMS4uLi4zLi4uMTEzLi4uMzIxLi4xLjIuLjMxLi4yMC4uMTQuLjMuMy4uLjIzLjEuMy4uMi4uLi4zLjIxMTIuMS4yLjIyLi4uLjMuLjIuLi4uMTIuLi4ifX0',
  steps: [
    // 1
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[1,2]] },
    // 2
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[2,1]] },
    // 3
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[3,1]] },
    // 4
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[4,1]] },
    // 5
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[10,2]] },
    // 6
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[0,1]] },
    // 7
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[13,2]] },
    // 8
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[14,1]] },
    // 9
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[5,2]] },
    // 10
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[15,1]] },
    // 11
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[19,2]] },
    // 12
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[9,1]] },
    // 13
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[23,2]] },
    // 14
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[22,2]] },
    // 15
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[12,1]] },
    // 16
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[24,1]] },
    // 17
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[26,2]] },
    // 18
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[16,1],[25,1]] },
    // 19
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[28,2]] },
    // 20
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[18,1],[29,1]] },
    // 21
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[30,2]] },
    // 22
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[20,1]] },
    // 23
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[21,2],[32,2]] },
    // 24
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[31,1]] },
    // 25
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[27,2],[36,2]] },
    // 26
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[37,1]] },
    // 27
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[40,2]] },
    // 28
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[41,2]] },
    // 29
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[42,2]] },
    // 30
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[46,2]] },
    // 31
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[45,2]] },
    // 32
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[35,1]] },
    // 33
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[47,1]] },
    // 34
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[48,2]] },
    // 35
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[38,1]] },
    // 36
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[50,2]] },
    // 37
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[56,2]] },
    // 38
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[55,1]] },
    // 39
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[49,2]] },
    // 40
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[59,1]] },
    // 41
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[58,1]] },
    // 42
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[53,2],[62,2]] },
    // 43
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[52,1],[63,1]] },
    // 44
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[51,1]] },
    // 45
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[61,1]] },
    // 46
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[67,2]] },
    // 47
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[57,1],[68,1]] },
    // 48
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[74,2]] },
    // 49
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[64,1],[73,1]] },
    // 50
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[82,2]] },
    // 51
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[72,1],[83,1]] },
    // 52
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[71,1]] },
    // 53
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[92,2]] },
    // 54
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[93,1]] },
    // 55
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[91,2]] },
    // 56
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[90,1]] },
    // 57
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[81,2]] },
    // 58
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[80,1]] },
    // 59
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[97,2]] },
    // 60
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[96,1]] },
    // 61
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[95,1]] },
    // 62
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[8,1]] },
    // 63
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[17,2]] },
    // 64
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[7,1]] },
    // 65
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[6,1]] },
    // 66
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[11,2]] },
    // 67
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[39,1]] },
    // 68
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[43,2]] },
    // 69
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[66,2]] },
    // 70
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[65,2]] },
    // 71
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[75,2]] },
    // 72
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[76,1]] },
    // 73
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[87,2]] },
    // 74
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[77,1],[86,1]] },
    // 75
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[85,1]] },
    // 76
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[84,1]] },
    // 77
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[88,2]] },
    // 78
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[78,1]] },
    // 79
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[94,1]] },
    // 80
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[89,2],[98,2]] },
    // 81
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[79,2]] },
    // 82
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[69,2]] },
    // 83
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[99,1]] },
    // 84
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[54,1]] },
    // 85
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[44,1]] },
    // 86
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[33,2]] },
    // 87
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[34,1]] },
    // 88
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[70,1]] },
    // 89
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[60,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
