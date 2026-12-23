// Mid-Loop, board 06 (size 6, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjYsImMiOiIwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJlIjoiMiwxOCw0MSIsImYiOjF9fQ',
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
    { hint: "The loop passes every dot.",
      set: [[2,1]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[18,1]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[41,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[45,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
