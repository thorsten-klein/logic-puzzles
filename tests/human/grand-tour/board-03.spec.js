// Grand Tour, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6OCwiZSI6IjE3LDIwLDI1LDQwLDQ0LDQ3LDY1LDY3LDY5LDc0LDc4LDgyLDkwLDkxLDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[75,2]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[70,2]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[23,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[24,1],[83,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2],[84,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[30,2]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[92,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[93,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[109,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[54,1]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 17
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[102,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[95,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 22
    { hint: "Suppose F2–G2 gets a cross.\nThen G1–G2 and G2–H2 get a line: the loop must pass through the cell at G2, and only these sides are open.\nNow the loop closes too early. So F2–G2 gets a line.",
      set: [[12,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[61,2]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[5,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[27,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[33,1],[86,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[59,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 43
    { hint: "Suppose D7–E7 gets a cross.\nThen E6–E7 and E7–E8 get a line: the loop must pass through the cell at E7, and only these sides are open.\nNow the loop closes too early. So D7–E7 gets a line.",
      set: [[45,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2],[107,2]] },
    // 45
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[52,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2],[98,2]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 55
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[42,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 58
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[35,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 61
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 64
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[15,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 71
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
