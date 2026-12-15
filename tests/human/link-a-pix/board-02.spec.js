// Link-a-Pix, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6NiwiZyI6IjUuNjMuMy4uLjExNTUuLi40LjEuMS4uLjE2NTQ1MTIyLi4uNSJ9fQ',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[7,2],[8,2],[33,2],[39,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[9,2],[34,2],[40,2]] },
    // 3
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[15,2],[42,2],[48,2]] },
    // 4
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[16,2],[17,2],[44,2],[50,2]] },
    // 5
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[20,2],[54,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[25,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 8
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[24,2],[53,2],[59,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[2,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[3,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[35,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 21
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[36,1]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[56,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[46,2]] },
    // 28
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 29
    { hint: "A line here would join two different numbers.",
      set: [[57,2]] },
    // 30
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[51,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[18,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[12,2]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 38
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 40
    { hint: "A line here would join two different numbers.",
      set: [[1,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[32,1]] },
    // 43
    { hint: "This cell already has two lines.",
      set: [[6,2],[37,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
