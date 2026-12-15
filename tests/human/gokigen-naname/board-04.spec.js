// Gokigen Naname, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjksImMiOjksImciOiIuLjEuLi4uLi4uMi4uMy4xLjI0LjEuLjIxMTMuLi4uLi4uLi4xMy4xLjEuMTMuLi4uMi4xMy4xMjEuLi4xLi4uLjIuMjMuLjEuLjIuMy4zLi4uLjIuMy4uLi4wLjAuMi4uMC4uIn19',
  steps: [
    // 1
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[0,2]] },
    // 2
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[9,1]] },
    // 3
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[8,2],[16,2]] },
    // 4
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[7,1],[17,1]] },
    // 5
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[15,2]] },
    // 6
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[6,1]] },
    // 7
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[18,1]] },
    // 8
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[44,2]] },
    // 9
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[35,1]] },
    // 10
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[26,1]] },
    // 11
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[72,1]] },
    // 12
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[73,2]] },
    // 13
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[74,1]] },
    // 14
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[76,2]] },
    // 15
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[75,1]] },
    // 16
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[78,2]] },
    // 17
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[79,1]] },
    // 18
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[4,2]] },
    // 19
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[5,1]] },
    // 20
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[12,2]] },
    // 21
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[3,2],[11,2]] },
    // 22
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[2,1]] },
    // 23
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[1,1]] },
    // 24
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[10,1]] },
    // 25
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[13,1]] },
    // 26
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[14,1]] },
    // 27
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[23,2]] },
    // 28
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[22,1]] },
    // 29
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[21,1]] },
    // 30
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[20,1]] },
    // 31
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[24,2]] },
    // 32
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[33,2]] },
    // 33
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[32,1]] },
    // 34
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[25,2]] },
    // 35
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[34,1]] },
    // 36
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[27,2]] },
    // 37
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[28,1]] },
    // 38
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[52,1]] },
    // 39
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[53,2]] },
    // 40
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[70,2]] },
    // 41
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[71,1]] },
    // 42
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[80,1]] },
    // 43
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[45,1]] },
    // 44
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[54,1]] },
    // 45
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[64,2]] },
    // 46
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[55,1],[63,1]] },
    // 47
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[46,2]] },
    // 48
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[48,1]] },
    // 49
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[19,1]] },
    // 50
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[51,2]] },
    // 51
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[60,2]] },
    // 52
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[61,1]] },
    // 53
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[62,1]] },
    // 54
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[69,2]] },
    // 55
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[68,2]] },
    // 56
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[59,1]] },
    // 57
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[77,2]] },
    // 58
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[67,1]] },
    // 59
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[58,1]] },
    // 60
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[66,1]] },
    // 61
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[57,1]] },
    // 62
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[65,1]] },
    // 63
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[47,2]] },
    // 64
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[38,2]] },
    // 65
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[29,2],[39,2]] },
    // 66
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[30,1]] },
    // 67
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[37,1]] },
    // 68
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[36,1]] },
    // 69
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[56,1]] },
    // 70
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[42,1]] },
    // 71
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[43,1]] },
    // 72
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[31,1]] },
    // 73
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[40,1]] },
    // 74
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[49,1]] },
    // 75
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[50,1]] },
    // 76
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
