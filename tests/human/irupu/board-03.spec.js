// Irupu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjcsIm0iOiIwMDAxMDAwMDAwMDAwMDEwMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDAwMDAxMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[77,1]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[48,2]] },
    // 3
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[6,2],[7,2],[43,2],[50,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[8,2],[44,2],[51,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[9,2],[10,2],[46,2],[53,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[11,2],[47,2],[54,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[45,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[16,2],[60,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[61,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 19
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[23,2],[69,2]] },
    // 20
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[27,2],[28,2],[67,2],[74,2]] },
    // 21
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[29,2],[68,2],[75,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[21,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 25
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[30,2],[31,2],[71,2],[78,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 28
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[32,2],[72,2],[79,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 30
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[33,2],[34,2],[81,2]] },
    // 31
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[35,2],[82,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 38
    { hint: "Suppose B3–C3 gets a line.\nThen A3–A4, A4–A5, A4–B4, B3–B4, B4–B5, B4–C4, C3–C4, C4–C5, C4–D4, D3–D4, D4–D5, A5–B5, B5–C5 and C5–D5 get a cross: the loop has 3 cells per circle, 18 in all, and it already reaches that many. No other cell can join it.\nNow the line can not go on from the cell at A5. So B3–C3 gets a cross.",
      set: [[13,2]] },
    // 39
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[12,2],[57,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 41
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[14,2],[58,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 43
    { hint: "The loop has 3 cells per circle, 18 in all, and it already reaches that many. No other cell can join it.",
      set: [[18,2],[19,2],[20,2],[24,2],[25,2],[26,2],[64,2],[65,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
