// Grand Tour, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('grand-tour', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZ3JhbmQtdG91ciIsImQiOnsibiI6NiwiZSI6IjcsOCwxOSwzMSw0Myw1MCJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[32,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2],[38,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[39,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 11
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[11,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[44,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[17,2]] },
    // 18
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[46,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[51,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
