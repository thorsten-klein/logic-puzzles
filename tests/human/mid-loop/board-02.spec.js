// Mid-Loop, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjYsImMiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJlIjoiNCwxNywyMywzNCw0Myw0NCw0Nyw0OCw1Niw1NyJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[17,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[23,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[34,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[43,1]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[44,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[50,2]] },
    // 9
    { hint: "The loop passes every dot.",
      set: [[47,1]] },
    // 10
    { hint: "The loop passes every dot.",
      set: [[48,1]] },
    // 11
    { hint: "The loop passes every dot.",
      set: [[56,1]] },
    // 12
    { hint: "The loop passes every dot.",
      set: [[57,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[51,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 15
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[54,2]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 57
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
