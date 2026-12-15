// Moonsun, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('moonsun', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibW9vbnN1biIsImQiOnsibiI6NiwiZyI6IjAwMDUwNTA1MDQwNDAwMDAwNTA0MDQwMzAwMDAwMTAyMDIwMzAwMDEwMTAyMDIwMzAwMDEwMTAyMDMwMzAwMDEwMTAyMDIwMyIsIm0iOiIxMDAyMDEwMDEwMTAxMDAxMDAwMTAwMDIwMTAwMTAyMDIwMDEifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
