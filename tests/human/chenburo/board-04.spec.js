// Chenburo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuPy4uLi4yLjUuLi4uLi4uLjUuLi4uLi4_Li4uLi4uMy4uPy4ifX0',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[2,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[7,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[25,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[30,2]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 7
    { hint: "The block with 2 would grow too big.",
      set: [[13,2]] },
    // 8
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 10
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[33,2]] },
    // 11
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 12
    { hint: "The block with 3 would grow too big.",
      set: [[20,2]] },
    // 13
    { hint: "The block with 3 would grow too big.",
      set: [[27,2]] },
    // 14
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 18
    { hint: "Suppose E2 is a shaded cell.\nThen E1 is a white cell, since the block with 5 would grow too big.\nThen F2 and E3 are white cells, since this cell would join two blocks that each have a clue.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 19
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 20
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[4,2]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 22
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 23
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 24
    { hint: "The block with 5 would grow too big.",
      set: [[21,2]] },
    // 25
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 26
    { hint: "Suppose E5 is a shaded cell.\nThen E4 and F5 are white cells, since this cell would join two blocks that each have a clue.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
