// Wataridori, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NiwiZyI6IjAwMDMwMzAzMDUwNTAwMDAwMDAwMDUwNTAwMDAwNjA0MDQwNTAwMDAwNjA0MDQwNTAwMDAwNjA0MDQwMTAwMDAwNjAyMDIwMSIsIm8iOiIuLi4wMy4uLi4uNC4wLjIuMi4wLjAuLi4uLi4uMC4uLi4wLi4ifX0',
  steps: [
    // 1
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[4,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 6
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[8,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[38,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 25
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[42,2]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 31
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[50,2]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 43
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 44
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[46,2]] },
    // 45
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 48
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[28,2],[57,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 52
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[52,2],[58,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
