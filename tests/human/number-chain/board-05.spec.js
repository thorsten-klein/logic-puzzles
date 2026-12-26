// Number Chain, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo3LCJ0IjoxMywiZyI6ImMyOTE2NjI3YWNjMTFkMTQ1ZGMxYzUxOTYzOTE2NmNjYzhiOTRjMWNjMjlkNzRhYzEifX0',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[2,2],[3,2],[45,2]] },
    // 2
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[7,2],[8,2],[44,2],[51,2]] },
    // 3
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[1,2]] },
    // 4
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[9,2],[52,2]] },
    // 5
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[10,2],[46,2],[53,2]] },
    // 6
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[4,2]] },
    // 7
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[11,2],[47,2],[54,2]] },
    // 8
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[5,2]] },
    // 9
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[48,2]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[55,2]] },
    // 11
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[12,2],[49,2],[56,2]] },
    // 12
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[15,2],[16,2],[60,2]] },
    // 13
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[17,2],[61,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[62,2]] },
    // 15
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[18,2],[19,2],[57,2],[64,2]] },
    // 16
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[63,2]] },
    // 17
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[23,2],[69,2]] },
    // 18
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[25,2],[26,2],[65,2],[72,2]] },
    // 19
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[27,2],[66,2],[73,2]] },
    // 20
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[28,2],[67,2],[74,2]] },
    // 21
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[31,2],[32,2],[79,2]] },
    // 22
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[33,2],[80,2]] },
    // 23
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[34,2],[81,2]] },
    // 24
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[35,2],[75,2],[82,2]] },
    // 25
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[40,2],[41,2]] },
    // 26
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[39,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[38,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[37,2]] },
    // 29
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[83,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 35
    { hint: "Suppose C4–D4 gets a line.\nNow the line does not pass each number from 1 to 13 once. So C4–D4 gets a cross.",
      set: [[20,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[58,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 41
    { hint: "Suppose A5–B5 gets a line.\nNow the line does not pass each number from 1 to 13 once. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 42
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[70,2]] },
    // 43
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[71,2]] },
    // 44
    { hint: "Suppose B1–B2 gets a line.\nNow the line does not pass each number from 1 to 13 once. So B1–B2 gets a cross.",
      set: [[43,2]] },
    // 45
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[0,2]] },
    // 46
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[42,1]] },
    // 47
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
