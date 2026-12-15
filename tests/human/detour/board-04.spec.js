// Detour, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDEwMTAxMDEwMjAyMDEwMTAxMDEwMzAzMDUwNTA1MDMwMzAzMDYwNTA1MDAwMzA0MDAwMDAwMDAwMDA0MDAwMDAwMDAwMDAwIiwiYyI6IjMsLTEsLTEsMiwtMSwxLC0xIn19',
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
      set: [[21,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2],[52,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[13,1],[39,1]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 53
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
