// Link-a-Pix, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6NywiZyI6IjQuMy4uNDQyLjQzLjQuMjExMTEyLjI1MzExMjQyLi4zLjMxMy4uNTMxNC4zMTE0Li4ifX0',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[12,2],[13,2],[50,2],[57,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[14,2],[51,2],[58,2]] },
    // 3
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[15,2],[52,2],[59,2]] },
    // 4
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[16,2],[53,2],[60,2]] },
    // 5
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[20,2],[21,2],[66,2]] },
    // 6
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[22,2],[67,2]] },
    // 7
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[29,2],[69,2],[76,2]] },
    // 8
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[34,2],[35,2],[75,2],[82,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[83,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[39,2],[81,2]] },
    // 13
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[37,2],[38,2],[79,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[80,2]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 17
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[64,1]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[65,1]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[62,1]] },
    // 22
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 24
    { hint: "A line here would join two different numbers.",
      set: [[24,2]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[25,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 27
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[74,1]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[42,2]] },
    // 31
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 32
    { hint: "A line here would join two different numbers.",
      set: [[1,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 34
    { hint: "A line here would join two different numbers.",
      set: [[6,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[56,2]] },
    // 40
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[63,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[70,2]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[77,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[78,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 46
    { hint: "A line here would join two different numbers.",
      set: [[54,2]] },
    // 47
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[61,1]] },
    // 48
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[68,2]] },
    // 49
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[28,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[27,2]] },
    // 51
    { hint: "A line here would join two different numbers.",
      set: [[72,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 53
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[73,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 57
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 59
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 60
    { hint: "This cell already has two lines.",
      set: [[11,2]] },
    // 61
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 63
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[47,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
