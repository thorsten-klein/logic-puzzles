// Detour, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDYwNjAzMDMwMDAwMDQwMzAzMDMwMzAzMDQwNDAzMDMwMjAyMDEwNDAyMDIwMjAyMDEwMTAyMDIwMjAyMDUwMTAxMDIwMjAyIiwiYyI6Ii0xLC0xLDcsNSwwLC0xLDEifX0',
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
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[37,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 19
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[2,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 21
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 25
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[9,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[47,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 39
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[17,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
