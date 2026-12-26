// Kuroshiro, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kuroshiro', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3NoaXJvIiwiZCI6eyJuIjo4LCJtIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMTAwMDAwMTAwMDAwMDIwMDAwMDAxMDAwMDAyMDAwMCIsInByZXNldCI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDIyMTAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 3
    { hint: "The loop goes straight through the circle at H5, and one side of this line is blocked.",
      set: [[34,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[95,1]] },
    // 5
    { hint: "The loop goes straight through the circle at D8, and one side of this line is blocked.",
      set: [[107,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[52,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 9
    { hint: "From the circle at D8 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[97,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2],[43,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 12
    { hint: "From the circle at D8 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[89,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2],[36,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 15
    { hint: "The loop goes straight through the circle at B5.",
      set: [[81,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[73,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[29,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 20
    { hint: "From the circle at B5 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[23,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2],[82,2]] },
    // 22
    { hint: "From the circle at B5 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[24,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2],[83,2]] },
    // 24
    { hint: "From the circle at B5 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[25,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2],[84,2]] },
    // 26
    { hint: "From the circle at B5 the loop has turned once already. It can not turn again before the next circle, so it goes straight on.",
      set: [[26,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2],[85,2]] },
    // 28
    { hint: "The loop goes straight through the circle at G4.",
      set: [[27,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2],[86,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 32
    { hint: "The loop goes straight through the circle at G6, and one side of this line is blocked.",
      set: [[102,2]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[41,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 37
    { hint: "Suppose F5–F6 gets a line.\nNow the loop can not go straight on at the cell at F5. So F5–F6 gets a cross.",
      set: [[93,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 39
    { hint: "Suppose F8–G8 gets a line.\nThen G7–G8 gets a line: the line must go on, and this is its only way out.\nNow the loop can not go straight on at the cell at G7. So F8–G8 gets a cross.",
      set: [[54,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 43
    { hint: "The loop goes straight through the circle at F7.",
      set: [[101,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
