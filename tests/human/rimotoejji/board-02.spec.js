// Rimotoejji, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6NiwiYyI6IjAwMDAwMjA1MDAwNTAwMTAwMDAwMDAwMDAifX0',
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
      set: [[5,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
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
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[44,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[49,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 42
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
