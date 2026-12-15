// Kuroshiro, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo4LCJtIjoiMDAyMDAwMDAwMDAwMDAxMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDEwMTAwMDAwMDIwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[88,1],[96,1]] },
    // 6
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[0,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 16
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 18
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[4,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 20
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[5,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 22
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[16,1]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[17,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[75,2]] },
    // 25
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[18,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2],[76,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2],[77,2]] },
    // 29
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[42,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[104,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2],[105,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 37
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[62,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[78,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 52
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[74,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[86,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 82
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
