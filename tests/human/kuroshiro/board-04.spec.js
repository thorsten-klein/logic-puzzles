// Kuroshiro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo3LCJtIjoiMDIwMDAwMDAwMTAwMDAwMDAwMDAwMTAwMDAwMDAwMDAyMDAwMDAwMDAxMDIwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop goes straight through the circle at B1, and one side of this line is blocked.",
      set: [[43,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[1,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 4
    { hint: "From the circle at B1 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[49,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 6
    { hint: "From the circle at B1 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[56,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 8
    { hint: "The loop goes straight through the circle at A4.",
      set: [[63,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 10
    { hint: "The loop goes straight through the circle at G6, and one side of this line is blocked.",
      set: [[35,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[76,1],[83,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 13
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[40,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 15
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[39,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 17
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[38,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 19
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[37,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 21
    { hint: "The loop goes straight through the circle at B7.",
      set: [[36,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 24
    { hint: "From the circle at B7 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[70,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 29
    { hint: "The loop goes straight through the circle at C2.",
      set: [[51,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[8,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 46
    { hint: "From the circle at C2 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[27,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[73,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 49
    { hint: "The loop goes straight through the circle at E5.",
      set: [[28,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[74,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
