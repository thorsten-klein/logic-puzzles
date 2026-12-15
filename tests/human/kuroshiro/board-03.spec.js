// Kuroshiro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo3LCJtIjoiMDIwMDAwMDAwMDAwMDExMDAyMDAwMDAxMDEwMDAyMDAwMjAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 20
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[14,1]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[59,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[24,1]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2],[71,2]] },
    // 26
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[28,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2],[75,2]] },
    // 29
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[58,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[51,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[72,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
