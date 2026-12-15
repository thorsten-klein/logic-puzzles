// Grand Tour, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6OCwiZSI6IjE2LDE3LDE4LDE5LDQ0LDUwLDUyLDU5LDYwLDcyLDc0LDg0LDg5LDkxLDkzLDk2LDEwMSwxMTAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2],[66,2]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[75,2]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2],[76,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2],[77,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[40,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[43,1],[97,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2],[36,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2],[106,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[37,1],[90,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2],[99,2]] },
    // 17
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[92,1],[100,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[32,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[108,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[30,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 30
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[48,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 33
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[41,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 44
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[9,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 55
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[61,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 59
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[78,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 65
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[86,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 71
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
