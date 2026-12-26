// Kuroshiro, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo3LCJtIjoiMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAxMDAwMDAyMDAwMDExMDAwMDAwMDAwMDAyMCIsInByZXNldCI6IjIyMjIyMjIwMDAwMDIwMTAwMTAwMDAwMjEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 10
    { hint: "The loop goes straight through the circle at B5.",
      set: [[25,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2],[71,2]] },
    // 12
    { hint: "The loop goes straight through the circle at G5, and one side of this line is blocked.",
      set: [[29,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[69,1],[76,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 17
    { hint: "From the circle at G5 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[16,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2],[61,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 20
    { hint: "The loop goes straight through the circle at E3.",
      set: [[15,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[59,2]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2],[60,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 25
    { hint: "The loop goes straight through the circle at A6, and one side of this line is blocked.",
      set: [[30,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[70,1],[77,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 30
    { hint: "From the circle at A6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[37,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 33
    { hint: "From the circle at A6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[38,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 35
    { hint: "From the circle at A6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[39,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 37
    { hint: "From the circle at A6 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[40,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 39
    { hint: "The loop goes straight through the circle at F7.",
      set: [[41,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 43
    { hint: "Suppose C2–C3 gets a line.\nNow the loop can not go straight on at the cell at C2. So C2–C3 gets a cross.",
      set: [[51,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 46
    { hint: "Suppose C5–C6 gets a line.\nNow the loop can not go straight on at the cell at C6. So C5–C6 gets a cross.",
      set: [[72,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 48
    { hint: "Suppose B3–C3 gets a line.\nThen B3–B4 gets a line: the line must go on, and this is its only way out.\nNow the loop can not go straight on at the cell at B4. So B3–C3 gets a cross.",
      set: [[13,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 52
    { hint: "The loop goes straight through the circle at C4.",
      set: [[65,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
