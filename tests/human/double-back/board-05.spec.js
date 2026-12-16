// Double Back, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwNTA1MDAwMDAwMDAwMTA1MDUwMDAwMDMwMTAxMDMwMzAzMDMwMTAxMDMwMzAyMDIwNDAxMDEwMTAyMDIwNDA0MDQwNDA0MDQifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[49,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[57,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 32
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[23,2],[50,2],[51,2]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[17,1],[44,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[45,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
