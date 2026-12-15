// Wataridori, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NSwiZyI6IjA0MDQwMTAxMDEwMzAyMDIwMTAxMDMwMjAyMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwibyI6Ii4yLjAuLjAuMi4uMC4xLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[33,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 8
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 9
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2],[21,2]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[20,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 15
    { hint: "No simple step is left. Here is one line.",
      set: [[5,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[4,2]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[25,2]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[6,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[27,2]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
