// Kuroshiro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo2LCJtIjoiMDIwMDAwMDAwMDAwMDAxMDAwMTAwMDAwMDIwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 11
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[20,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2],[55,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 19
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[32,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[2,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
