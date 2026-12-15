// Grand Tour, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6NiwiZSI6IjMsMTAsMjYsMzksNDAsNDMsNDUsNDYsNTcifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[37,2]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[13,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[44,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[47,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[33,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[6,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 23
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[49,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
