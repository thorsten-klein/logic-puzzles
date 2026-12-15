// Kuroshiro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo3LCJtIjoiMDAyMDAwMDAwMDAwMDEwMDAyMDAwMTAwMDAwMDAwMDAwMDAwMDEwMDAwMDIwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 4
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[56,1],[63,1]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 22
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[0,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 28
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[14,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[59,2]] },
    // 31
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[16,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2],[60,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 40
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[17,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 43
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[58,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
