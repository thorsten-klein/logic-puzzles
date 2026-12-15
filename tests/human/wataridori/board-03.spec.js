// Wataridori, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NSwiZyI6IjAzMDMwMzAzMDIwMzAzMDMwMzAyMDMwNDA0MDAwMDAwMDQwMDAwMDAwMDAwMDAwMDAxIiwibyI6IjAyLi4uLi4wLi4uLi4wLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 3
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[21,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 6
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 7
    { hint: "No simple step is left. Here is one line.",
      set: [[4,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[25,2]] },
    // 9
    { hint: "No simple step is left. Here is one line.",
      set: [[5,1]] },
    // 10
    { hint: "This cell already has two lines.",
      set: [[26,2]] },
    // 11
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[27,2]] },
    // 12
    { hint: "No simple step is left. Here is one line.",
      set: [[23,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[3,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
