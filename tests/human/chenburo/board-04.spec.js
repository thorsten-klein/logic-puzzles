// Chenburo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuLjEuPy4uLi4uLi4zLi4uLjIuMi4yLi4uLi4uMy4uLi4xLi4ifX0',
  steps: [
    // 1
    { hint: "The block with 1 would grow too big.",
      set: [[1,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[3,2]] },
    // 3
    { hint: "The block with 1 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[13,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[20,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[22,2]] },
    // 8
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[27,2]] },
    // 9
    { hint: "The block with 1 would grow too big.",
      set: [[32,2]] },
    // 10
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[34,2]] },
    // 11
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 12
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 13
    { hint: "The block with 2 would grow too big.",
      set: [[9,2]] },
    // 14
    { hint: "The block with 2 would grow too big.",
      set: [[14,2]] },
    // 15
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 16
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 17
    { hint: "The block with 2 would grow too big.",
      set: [[24,2]] },
    // 18
    { hint: "The block with 2 would grow too big.",
      set: [[26,2]] },
    // 19
    { hint: "The block with 2 would grow too big.",
      set: [[31,2]] },
    // 20
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 21
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[23,2]] },
    // 22
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 23
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[5,2]] },
    // 24
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 25
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 26
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 27
    { hint: "Suppose A1 is a shaded cell.\nThen B2 is a white cell, since the block with 3 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 28
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
