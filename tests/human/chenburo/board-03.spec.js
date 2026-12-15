// Chenburo, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uPy4zLi4uLi4uLi4uNS4xLi4uLjIuLjIuLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[12,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[17,2]] },
    // 4
    { hint: "The block with 1 would grow too big.",
      set: [[19,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[22,2]] },
    // 6
    { hint: "The block with 1 would grow too big.",
      set: [[24,2]] },
    // 7
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 8
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 9
    { hint: "The block with 2 would grow too big.",
      set: [[28,2]] },
    // 10
    { hint: "The block with 2 would grow too big.",
      set: [[35,2]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 13
    { hint: "The block with 3 would grow too big.",
      set: [[2,2]] },
    // 14
    { hint: "The block with 3 would grow too big.",
      set: [[7,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 17
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[3,2]] },
    // 18
    { hint: "Suppose B3 is a shaded cell.\nThen C3 is a white cell, since the block with 5 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose C4 is a shaded cell.\nThen C3 and D4 are white cells, since this cell would join two blocks that each have a clue.\nThen B5, D5 and C6 are white cells, since the block with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 21
    { hint: "The block with 5 would grow too big.",
      set: [[21,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
