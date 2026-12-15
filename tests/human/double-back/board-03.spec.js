// Double Back, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwMjAyMDIwMjAyMDMwMTAxMDEwMjAyMDMwMTA0MDEwMjAwMDMwMTA0MDEwMjAwMDMwNDA0MDAwMDAwMDMwNDAwMDAwMDAwMDAifX0',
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
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 19
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[19,2],[24,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 30
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 33
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[50,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 53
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
