// Gokigen Naname, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uLi4uMC4uMi4uLjIxLjEyMjMuMy4yLjIuMS4yLi4yLjAyMi4uLjMuMi4xLi4yLi4zLi4zMS4yLi4zLjIxLjIyLi4uMi4yLi4zLjEuMi4uLjEzLi4uLi4uMjQuLi4uLjEuMi4uMi4zLjIuMjEuLjIuLjAuMTAuLi4ifX0',
  steps: [
    // 1
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[5,2]] },
    // 2
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[4,1]] },
    // 3
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[7,2]] },
    // 4
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[8,1]] },
    // 5
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[15,2]] },
    // 6
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[14,1]] },
    // 7
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[3,2]] },
    // 8
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[13,1]] },
    // 9
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[10,2]] },
    // 10
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[20,1]] },
    // 11
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[24,2]] },
    // 12
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[23,1]] },
    // 13
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[30,2]] },
    // 14
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[31,2]] },
    // 15
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[21,1]] },
    // 16
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[32,2]] },
    // 17
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[22,1]] },
    // 18
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[40,2]] },
    // 19
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[50,1]] },
    // 20
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[60,2]] },
    // 21
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[70,1]] },
    // 22
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[72,2],[81,2]] },
    // 23
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[71,1],[82,1]] },
    // 24
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[80,2]] },
    // 25
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[89,2]] },
    // 26
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[79,1]] },
    // 27
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[91,2]] },
    // 28
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[92,1]] },
    // 29
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[88,2],[99,2]] },
    // 30
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[98,1]] },
    // 31
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[87,2]] },
    // 32
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[77,2]] },
    // 33
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[78,1]] },
    // 34
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[97,1]] },
    // 35
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[90,1]] },
    // 36
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[93,2]] },
    // 37
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[94,1]] },
    // 38
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[96,2]] },
    // 39
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[95,2]] },
    // 40
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[0,2]] },
    // 41
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[17,1]] },
    // 42
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[18,1]] },
    // 43
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[9,2]] },
    // 44
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[19,1]] },
    // 45
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[1,2]] },
    // 46
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[11,2]] },
    // 47
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[12,2]] },
    // 48
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[2,1]] },
    // 49
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[6,2]] },
    // 50
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[16,2]] },
    // 51
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[36,1]] },
    // 52
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[39,1]] },
    // 53
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[29,1]] },
    // 54
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[28,1]] },
    // 55
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[27,1]] },
    // 56
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[47,2]] },
    // 57
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[48,1]] },
    // 58
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[57,2]] },
    // 59
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[58,1]] },
    // 60
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[69,2]] },
    // 61
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[59,1],[68,1]] },
    // 62
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[49,1]] },
    // 63
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[38,2]] },
    // 64
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[37,2]] },
    // 65
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[26,1]] },
    // 66
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[25,1]] },
    // 67
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[35,2]] },
    // 68
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[34,2]] },
    // 69
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[44,2]] },
    // 70
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[45,1]] },
    // 71
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[54,2]] },
    // 72
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[55,1]] },
    // 73
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[56,2]] },
    // 74
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[46,1]] },
    // 75
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[66,2]] },
    // 76
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[67,1]] },
    // 77
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[76,2]] },
    // 78
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[53,2]] },
    // 79
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[43,2],[52,2]] },
    // 80
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[42,1]] },
    // 81
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[41,1]] },
    // 82
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[33,2]] },
    // 83
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[51,1]] },
    // 84
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[62,2]] },
    // 85
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[61,1]] },
    // 86
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[73,1]] },
    // 87
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[83,1]] },
    // 88
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[84,1]] },
    // 89
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[63,1]] },
    // 90
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[64,1]] },
    // 91
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[74,2]] },
    // 92
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[65,1]] },
    // 93
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[75,1]] },
    // 94
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[85,1]] },
    // 95
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[86,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
