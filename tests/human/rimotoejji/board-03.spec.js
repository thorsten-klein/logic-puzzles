// Rimotoejji, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6NiwiYyI6IjAwMDMwMDAwMDAwMDQwMDEwMDA1NTAwMDAifX0',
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
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[48,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 17
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 37
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[52,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[13,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 45
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[50,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
