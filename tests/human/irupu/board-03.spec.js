// Irupu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjcsIm0iOiIwMDAwMDAxMDAwMDAwMTAwMDEwMDAwMDAwMDAwMDAwMDAwMTAwMDEwMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[48,1]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[0,2],[42,2]] },
    // 3
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[1,2],[43,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[2,2],[44,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[6,2],[49,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[7,2],[50,2]] },
    // 7
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[8,2],[51,2]] },
    // 8
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[12,2],[56,2]] },
    // 9
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[18,2],[63,2]] },
    // 10
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[19,2],[57,2],[64,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 12
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[20,2],[58,2],[65,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[21,2],[22,2],[60,2],[67,2]] },
    // 15
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[23,2],[61,2],[68,2]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[24,2],[70,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[25,2],[71,2]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[26,2],[72,2]] },
    // 19
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[30,2],[77,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 21
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[53,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 30
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[54,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 53
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[34,2],[74,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 55
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[29,2],[75,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
