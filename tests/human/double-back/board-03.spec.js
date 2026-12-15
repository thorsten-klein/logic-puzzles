// Double Back, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwNDA0MDQwNDA0MDQwMTAzMDMwMzAwMDQwMTAxMDMwMzAwMDQwMTAxMDMwMzAwMDAwMTAxMDMwMDAwMDAwMjAyMDIwMjAyMDAifX0',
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
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 7
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[1,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 10
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[2,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 20
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 26
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 31
    { hint: "The loop must visit this region twice, and only these border crossings are left.",
      set: [[55,1],[56,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 33
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 40
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[11,2],[16,2],[21,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
