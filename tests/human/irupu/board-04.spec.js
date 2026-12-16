// Irupu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjcsIm0iOiIwMTAwMDAwMTAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMTAxMDAwIn19',
  steps: [
    // 1
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[3,2],[4,2],[46,2]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[47,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[55,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[13,2],[14,2],[51,2],[58,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[16,2],[53,2],[60,2]] },
    // 7
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[54,2],[61,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 11
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[18,2],[19,2],[57,2],[64,2]] },
    // 12
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[20,2],[65,2]] },
    // 13
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[21,2],[22,2],[67,2]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[23,2],[68,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[25,2],[26,2],[72,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[27,2],[28,2],[74,2]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[29,2],[75,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 20
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[33,2],[34,2],[81,2]] },
    // 21
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[35,2],[82,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[80,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 31
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[12,2],[50,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 52
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[31,2],[78,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
