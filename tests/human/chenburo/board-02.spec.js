// Chenburo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLi4xLi4uMi4uMi4uLjMuMS4uLi4uIn19',
  steps: [
    // 1
    { hint: "The block with 1 would grow too big.",
      set: [[1,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[5,2]] },
    // 3
    { hint: "The block with 1 would grow too big.",
      set: [[7,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[11,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[12,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[14,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 8
    { hint: "The block with 1 would grow too big.",
      set: [[24,2]] },
    // 9
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 10
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 11
    { hint: "The block with 2 would grow too big.",
      set: [[3,2]] },
    // 12
    { hint: "The block with 2 would grow too big.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 14
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 15
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 16
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 17
    { hint: "The block with 2 would grow too big.",
      set: [[20,2]] },
    // 18
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 19
    { hint: "Suppose B5 is a shaded cell.\nThen D5 is a white cell, since the block with 3 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[21,2]] },
    // 20
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
