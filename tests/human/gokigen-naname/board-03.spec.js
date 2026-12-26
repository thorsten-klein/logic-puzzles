// Gokigen Naname, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjcsImMiOjcsImciOiIuMC4uLi4yLjAuLi4uMy4uLi4uMS4zLjEuMy4uMzEyMS4uMjIzLi4wMS4uMy4uMS4xLjMuMS4uMS4uMTEuLjExIn19',
  steps: [
    // 1
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[1,2]] },
    // 2
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[0,1]] },
    // 3
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[5,2]] },
    // 4
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[6,1]] },
    // 5
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[7,2]] },
    // 6
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[27,2]] },
    // 7
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[20,2]] },
    // 8
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[13,2]] },
    // 9
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[34,1]] },
    // 10
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[48,1]] },
    // 11
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[41,1]] },
    // 12
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[33,2]] },
    // 13
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[40,1]] },
    // 14
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[47,1]] },
    // 15
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[12,2]] },
    // 16
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[11,2]] },
    // 17
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[4,1]] },
    // 18
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[18,2]] },
    // 19
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[19,1]] },
    // 20
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[26,1]] },
    // 21
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[25,1]] },
    // 22
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[31,2]] },
    // 23
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[24,1],[32,1]] },
    // 24
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[17,1]] },
    // 25
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[9,2]] },
    // 26
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[10,1],[16,1]] },
    // 27
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[30,2]] },
    // 28
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[23,1]] },
    // 29
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[29,2]] },
    // 30
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[22,1]] },
    // 31
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[37,2]] },
    // 32
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[38,1]] },
    // 33
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[46,2]] },
    // 34
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[39,1],[45,1]] },
    // 35
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[44,1]] },
    // 36
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[43,1]] },
    // 37
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[36,1]] },
    // 38
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[3,1]] },
    // 39
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[15,1]] },
    // 40
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[21,2]] },
    // 41
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[14,1]] },
    // 42
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[2,2]] },
    // 43
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[8,2]] },
    // 44
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[28,2]] },
    // 45
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[35,2]] },
    // 46
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[42,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
