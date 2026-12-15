// Dotchi-Loop, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjYsImciOiIwMDA2MDYwNjA2MDYwMTAxMDYwNjA2MDYwMTAxMDUwNTA1MDUwMjAyMDUwNTA1MDMwMjA0MDUwNTA1MDMwMjA0MDUwNTAzMDMiLCJtIjoiMDAwMTAxMDIwMTAwMjAxMDAwMjAxMjAwMDAxMDIwMDIxMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "The loop never enters a black circle.",
      set: [[5,2],[6,2],[31,2],[37,2]] },
    // 3
    { hint: "The loop never enters a black circle.",
      set: [[10,2],[36,2],[42,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 7
    { hint: "The loop never enters a black circle.",
      set: [[15,2],[48,2]] },
    // 8
    { hint: "The loop never enters a black circle.",
      set: [[17,2],[18,2],[45,2],[51,2]] },
    // 9
    { hint: "The loop never enters a black circle.",
      set: [[23,2],[24,2],[52,2],[58,2]] },
    // 10
    { hint: "The loop never enters a black circle.",
      set: [[25,2],[26,2],[55,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[56,1]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[50,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[46,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
