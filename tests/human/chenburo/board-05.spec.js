// Chenburo, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuPy4uMi4zLi4uLj8uLi4yLi4uLi4uLi4uLj8uLjMyLi4uPy4ifX0',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[5,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[7,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[28,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[35,2]] },
    // 7
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 8
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[2,2]] },
    // 9
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[9,2]] },
    // 10
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 12
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[17,2]] },
    // 13
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 14
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 15
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[21,2]] },
    // 16
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 17
    { hint: "The block with 2 would grow too big.",
      set: [[8,2]] },
    // 18
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[13,2]] },
    // 19
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[20,2]] },
    // 20
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 21
    { hint: "The block with 3 would grow too big.",
      set: [[19,2]] },
    // 22
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[24,2]] },
    // 23
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
