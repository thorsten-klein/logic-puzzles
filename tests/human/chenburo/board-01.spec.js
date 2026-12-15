// Chenburo, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIuPy4yLjIuLi4uLi4xLi4uLi4uMS4uLjIuIn19',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[2,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[6,2]] },
    // 4
    { hint: "The block with 1 would grow too big.",
      set: [[7,2]] },
    // 5
    { hint: "The block with 1 would grow too big.",
      set: [[11,2]] },
    // 6
    { hint: "The block with 1 would grow too big.",
      set: [[13,2]] },
    // 7
    { hint: "The block with 1 would grow too big.",
      set: [[14,2]] },
    // 8
    { hint: "The block with 1 would grow too big.",
      set: [[17,2]] },
    // 9
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 10
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[24,2]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 12
    { hint: "The block with 2 would grow too big.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 14
    { hint: "The block with 2 would grow too big.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 17
    { hint: "Suppose E1 is a shaded cell.\nThen D2 and E2 are white cells, since the block with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 18
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
