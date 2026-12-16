// Irupu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('irupu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaXJ1cHUiLCJkIjp7Im4iOjgsIm0iOiIwMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDAxMDAwMDAxMDEwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[0,2],[56,2]] },
    // 2
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[1,2],[2,2],[58,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 4
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[3,2],[59,2]] },
    // 5
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[4,2],[60,2]] },
    // 6
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[5,2],[6,2],[62,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 9
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[15,2],[16,2],[66,2],[74,2]] },
    // 10
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[17,2],[67,2],[75,2]] },
    // 11
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[20,2],[71,2],[79,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 13
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[23,2],[24,2],[83,2]] },
    // 14
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[34,2],[87,2],[95,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 16
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[35,2],[36,2],[89,2],[97,2]] },
    // 17
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[37,2],[90,2],[98,2]] },
    // 18
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[38,2],[91,2],[99,2]] },
    // 19
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[39,2],[40,2],[93,2],[101,2]] },
    // 20
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[41,2],[103,2]] },
    // 21
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[42,2],[43,2],[105,2]] },
    // 22
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[44,2],[106,2]] },
    // 23
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[45,2],[107,2]] },
    // 24
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[46,2],[47,2],[109,2]] },
    // 25
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[48,2],[102,2],[110,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 31
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[49,2],[104,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 34
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[80,1]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 47
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[14,2],[73,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 50
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[22,2],[81,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 55
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 68
    { hint: "This cell fits in no straight block of three cells with exactly one circle. So the loop does not pass here.",
      set: [[26,2],[85,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
