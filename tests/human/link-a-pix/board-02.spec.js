// Link-a-Pix, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6NiwiZyI6IjIyNDEzMTEuLjYuMjI0Li4zMjIuLjIyMTM2NjEuNi4zLi4uMSJ9fQ',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[2,2],[3,2],[33,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[4,2],[35,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[34,1]] },
    // 4
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[5,2],[30,2],[36,2]] },
    // 5
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[31,2]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[32,1]] },
    // 8
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[19,2],[47,2],[53,2]] },
    // 9
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[22,2],[23,2],[51,2],[57,2]] },
    // 10
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[29,2],[59,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[24,1]] },
    // 12
    { hint: "A line here would join two different numbers.",
      set: [[7,2]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 14
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[13,2],[14,2],[46,2]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[15,2],[48,2]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 23
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 25
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[45,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 29
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 32
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[43,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 36
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[52,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2],[50,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
