// Wataridori, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NiwiZyI6IjA2MDQwNDA1MDUwNTA2MDAwNDA1MDUwNTAyMDAwMzA1MDUwNTAyMDIwMzA1MDUwNTAyMDEwMTAxMDEwNTAyMDEwMTAxMDEwMSIsIm8iOiIuLi40MC4uLi4uMy4wMC4uMy4uLi4wLi4uLjAuLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 2
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[34,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[40,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 13
    { hint: "No simple step is left. Here is one line.",
      set: [[0,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 16
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[32,2]] },
    // 19
    { hint: "No simple step is left. Here is one line.",
      set: [[6,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2]] },
    // 24
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[11,2],[43,2]] },
    // 25
    { hint: "No simple step is left. Here is one line.",
      set: [[7,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 28
    { hint: "No simple step is left. Here is one line.",
      set: [[12,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 31
    { hint: "No simple step is left. Here is one line.",
      set: [[13,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 33
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[46,2]] },
    // 34
    { hint: "No simple step is left. Here is one line.",
      set: [[18,1]] },
    // 35
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[51,2]] },
    // 36
    { hint: "No simple step is left. Here is one line.",
      set: [[19,1]] },
    // 37
    { hint: "This cell already has two lines.",
      set: [[52,2]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[53,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 40
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[59,2]] },
    // 41
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 42
    { hint: "No simple step is left. Here is one line.",
      set: [[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
