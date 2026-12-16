// Kuroshiro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo3LCJtIjoiMDIwMDAwMDAwMDAwMDAxMDEwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAxMDIwMDAwMCJ9fQ',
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
    { hint: "The loop goes straight through the circle at A3.",
      set: [[56,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 8
    { hint: "The loop goes straight through the circle at G6, and one side of this line is blocked.",
      set: [[35,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[76,1],[83,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 11
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[40,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 13
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[39,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 15
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[38,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 17
    { hint: "From the circle at G6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[37,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 19
    { hint: "The loop goes straight through the circle at B7.",
      set: [[36,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 22
    { hint: "From the circle at B7 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[70,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 24
    { hint: "From the circle at B7 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[63,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 28
    { hint: "The loop goes straight through the circle at F5.",
      set: [[29,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2],[75,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 38
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 46
    { hint: "From the circle at F5 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[58,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[20,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 49
    { hint: "The loop goes straight through the circle at C3.",
      set: [[51,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[14,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
