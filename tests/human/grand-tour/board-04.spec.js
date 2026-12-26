// Grand Tour, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6OCwiZSI6IjEyLDMzLDM3LDU5LDY2LDY3LDY5LDcxLDczLDc1LDc3LDc4LDgxLDg3LDkwLDkyLDExMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[10,2]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[61,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[5,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[60,1],[68,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[17,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[19,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[22,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[72,1],[80,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2],[98,2]] },
    // 21
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[109,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[26,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[94,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[48,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[102,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[85,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[84,2]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[93,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 43
    { hint: "Suppose D7–E7 gets a cross.\nThen E6–E7 and E7–E8 get a line: the loop must pass through the cell at E7, and only these sides are open.\nNow the loop closes too early. So D7–E7 gets a line.",
      set: [[45,1]] },
    // 44
    { hint: "Suppose D4–D5 gets a cross.\nThen D5–D6 and C5–D5 get a line: the loop must pass through the cell at D5, and only these sides are open.\nNow the loop closes too early. So D4–D5 gets a line.",
      set: [[83,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[74,1],[82,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[30,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2],[99,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 58
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 62
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 65
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[35,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 69
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[105,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 72
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
