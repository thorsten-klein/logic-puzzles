// Wataridori, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NCwiZyI6IjAyMDIwMTAxMDIwMjAyMDEwMDAwMDEwMTAwMDAwMDAwIiwibyI6IjAuLi4yLi4wLi4wLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2]] },
    // 3
    { hint: "No simple step is left. Here is one line.",
      set: [[1,1]] },
    // 4
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 6
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[19,2]] },
    // 9
    { hint: "No simple step is left. Here is one line.",
      set: [[3,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 12
    { hint: "No simple step is left. Here is one line.",
      set: [[4,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[17,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
