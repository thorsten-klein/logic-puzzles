// Number Chain, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo3LCJ0IjoxOSwiZyI6ImdkZWFoYmNjMWIzNDJlamVlZ2dnajg4Z2c2ZzM3ODgzNTZmYmU0OWVlYWhpMmU5Z2UifX0',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[1,2],[2,2],[44,2]] },
    // 2
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[11,2],[48,2],[55,2]] },
    // 3
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[5,2]] },
    // 4
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[12,2],[13,2],[50,2],[57,2]] },
    // 5
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[14,2],[51,2],[58,2]] },
    // 6
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[15,2],[52,2],[59,2]] },
    // 7
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[16,2],[53,2],[60,2]] },
    // 8
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[17,2],[54,2],[61,2]] },
    // 9
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[62,2]] },
    // 10
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[19,2],[20,2],[65,2]] },
    // 11
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[21,2],[66,2]] },
    // 12
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[22,2],[23,2],[68,2]] },
    // 13
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[67,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[69,2]] },
    // 15
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[30,2],[31,2],[71,2],[78,2]] },
    // 16
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[33,2],[34,2],[74,2],[81,2]] },
    // 17
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[35,2],[75,2],[82,2]] },
    // 18
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[38,2],[39,2],[80,2]] },
    // 19
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[40,2]] },
    // 20
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[83,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[47,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[10,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 30
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[45,2]] },
    // 31
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[46,2]] },
    // 32
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[9,2]] },
    // 33
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[8,2]] },
    // 34
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[7,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[64,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 38
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[25,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 40
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[72,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 52
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
