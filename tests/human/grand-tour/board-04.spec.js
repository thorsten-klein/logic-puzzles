// Grand Tour, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6OCwiZSI6IjksMTQsMTUsMjMsNDIsNDMsNTIsNjksNzUsNzgsODAsODUsOTEsOTQsMTAyLDExMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[73,2]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[83,2]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2],[41,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[95,1],[103,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2],[105,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2],[48,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[35,1],[88,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 17
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[109,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 19
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[7,1],[8,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[66,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[81,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2],[82,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[67,2]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[59,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[60,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[89,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[90,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 50
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[45,1],[99,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[46,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 55
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[33,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[27,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[25,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[19,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 73
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[61,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
