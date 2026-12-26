// Irupu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjgsIm0iOiIwMDAxMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAxMDAwMDEwMDAwMDAwMDAwMDAwMDAxMDAxMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[6,2],[62,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 3
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[7,2],[8,2],[57,2],[65,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[9,2],[58,2],[66,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[10,2],[11,2],[60,2],[68,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[12,2],[61,2],[69,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[59,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 15
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[13,2],[70,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[18,2],[76,2]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[19,2],[77,2]] },
    // 19
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[20,2],[78,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 21
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[26,2],[27,2],[86,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 23
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[31,2],[32,2],[84,2],[92,2]] },
    // 24
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[33,2],[85,2],[93,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 27
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[34,2],[94,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 29
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[35,2],[36,2],[89,2],[97,2]] },
    // 30
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[37,2],[90,2],[98,2]] },
    // 31
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[38,2],[39,2],[100,2]] },
    // 32
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[40,2],[101,2]] },
    // 33
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[41,2],[102,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 35
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[47,2],[48,2],[110,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 39
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[49,2],[50,2],[105,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[96,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 44
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[51,2],[106,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 46
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[52,2],[107,2]] },
    // 47
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[53,2],[108,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 53
    { hint: "Suppose B3–C3 gets a line.\nThen A3–A4, A4–A5, A4–B4, B3–B4, B4–B5, B4–C4, C3–C4, C4–C5, C4–D4, D3–D4, D4–D5, A5–B5, B5–C5 and C5–D5 get a cross: the loop has 3 cells per circle, 18 in all, and it already reaches that many. No other cell can join it.\nNow the line can not go on from the cell at A5. So B3–C3 gets a cross.",
      set: [[15,2]] },
    // 54
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[14,2],[73,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 56
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[16,2],[74,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 58
    { hint: "The loop has 3 cells per circle, 18 in all, and it already reaches that many. No other cell can join it.",
      set: [[21,2],[22,2],[23,2],[28,2],[29,2],[30,2],[81,2],[82,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
