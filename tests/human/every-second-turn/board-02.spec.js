// Every Second Turn, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjYsIm8iOiIxMDAwMTAwMDAxMDAwMDEwMDAwMDAwMTAwMTAwMDAwMDAwMDEiLCJlIjoiIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 9
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[39,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 22
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[44,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 54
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
