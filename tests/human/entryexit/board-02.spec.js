// EntryExit, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo2LCJnIjoiMDEwMTAxMDIwNTA1MDEwMzAyMDIwNTA1MDEwMzA0MDQwNDA2MDAwMzAzMDcwNzA2MDAwMzAzMDgwODA4MDAwMDA5MDgwODA4In19',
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
      set: [[2,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 12
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 17
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[8,2],[38,2],[39,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 20
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[44,1]] },
    // 27
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[15,2],[17,2],[20,2],[22,2],[55,2],[56,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[49,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 34
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[45,2],[46,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 36
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[51,1]] },
    // 37
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[52,2],[53,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 43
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
