// Gokigen Naname, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjYsImMiOjYsImciOiIxLi4yMS4wLi4yLjMuLi4yMi4yMi4xLjMxLjMuMi4uLjIuLi40LjMuMy4uLjEuLjAuIn19',
  steps: [
    // 1
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[0,1]] },
    // 2
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[2,2]] },
    // 3
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[3,1]] },
    // 4
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[4,1]] },
    // 5
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[5,1]] },
    // 6
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[9,2]] },
    // 7
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[10,1]] },
    // 8
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[15,2]] },
    // 9
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[16,1]] },
    // 10
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[14,2],[21,2]] },
    // 11
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[20,1]] },
    // 12
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[18,2]] },
    // 13
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[12,2]] },
    // 14
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[24,1]] },
    // 15
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[25,2],[30,2]] },
    // 16
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[31,1]] },
    // 17
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[32,1]] },
    // 18
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[27,2]] },
    // 19
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[26,1],[33,1]] },
    // 20
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[34,2]] },
    // 21
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[35,1]] },
    // 22
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[8,2]] },
    // 23
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[19,2]] },
    // 24
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[13,2]] },
    // 25
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[7,2]] },
    // 26
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[1,2]] },
    // 27
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[6,2]] },
    // 28
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[28,2]] },
    // 29
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[22,2]] },
    // 30
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[29,2]] },
    // 31
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[23,2]] },
    // 32
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[17,2]] },
    // 33
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[11,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
