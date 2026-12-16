// Kuroshiro, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo4LCJtIjoiMDAwMDAwMDAwMDAyMDAwMDEwMDAwMDAwMDIwMDAwMDAwMDEwMDAwMDAyMDAwMDAwMTAwMDEwMDAwMDAyMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop goes straight through the circle at A3, and one side of this line is blocked.",
      set: [[14,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[64,1],[72,1]] },
    // 3
    { hint: "The loop goes straight through the circle at A7, and one side of this line is blocked.",
      set: [[42,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[96,1],[104,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 6
    { hint: "From the circle at A7 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[50,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 8
    { hint: "From the circle at A7 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[51,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 10
    { hint: "The loop goes straight through the circle at D8.",
      set: [[52,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 15
    { hint: "From the circle at A3 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[8,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2],[65,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 18
    { hint: "From the circle at A3 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[9,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[66,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 21
    { hint: "The loop goes straight through the circle at D2.",
      set: [[10,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[67,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 28
    { hint: "The loop goes straight through the circle at B4, and one side of this line is blocked.",
      set: [[81,2]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[22,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 36
    { hint: "The loop goes straight through the circle at B6.",
      set: [[36,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2],[97,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 40
    { hint: "The loop goes straight through the circle at C5, and one side of this line is blocked.",
      set: [[30,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[82,1],[90,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2],[98,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 47
    { hint: "The loop goes straight through the circle at E7, and one side of this line is blocked.",
      set: [[46,2]] },
    // 48
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[100,1],[108,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
