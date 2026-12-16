// Double Back, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwNDA0MDQwNDA0MDQwNDAzMDEwMTAxMDEwMzAzMDMwMzAyMDEwMzAzMDMwMDAyMDEwMDAwMDAwMDAyMDEwMDAyMDIwMjAyMDEifX0',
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
      set: [[2,1]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 12
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 25
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[14,2],[19,2],[24,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[56,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
