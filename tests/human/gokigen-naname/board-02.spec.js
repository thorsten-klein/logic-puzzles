// Gokigen Naname, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLjAxMS4wMC4uLi4uLi4uMTIuLjEuNDIuMS4xLi4uMi40LjExMzIuLi4uMS4uMjEuIn19',
  steps: [
    // 1
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[2,2]] },
    // 2
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[1,1]] },
    // 3
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[3,2]] },
    // 4
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[4,2]] },
    // 5
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[5,1]] },
    // 6
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[6,2]] },
    // 7
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[0,1]] },
    // 8
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[13,2],[18,2]] },
    // 9
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[7,2],[14,2]] },
    // 10
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[8,1]] },
    // 11
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[15,2]] },
    // 12
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[9,1]] },
    // 13
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[12,1],[19,1]] },
    // 14
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[20,1]] },
    // 15
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[23,2],[28,2]] },
    // 16
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[17,2]] },
    // 17
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[11,2]] },
    // 18
    { hint: "This 4 needs exactly 4 lines touching it. That settles these cells.",
      set: [[22,1],[29,1]] },
    // 19
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[16,1],[21,1]] },
    // 20
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[34,2]] },
    // 21
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[33,1]] },
    // 22
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[35,2]] },
    // 23
    { hint: "The other diagonal would close a loop, so this one goes here.",
      set: [[10,2]] },
    // 24
    { hint: "A \"\\\" line here leads to a dead end, so this cell is a \"/\" line.",
      set: [[24,2]] },
    // 25
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[30,2]] },
    // 26
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[31,2]] },
    // 27
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[25,1]] },
    // 28
    { hint: "A \"/\" line here leads to a dead end, so it needs a \"\\\" line.",
      set: [[26,1]] },
    // 29
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[27,1]] },
    // 30
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
