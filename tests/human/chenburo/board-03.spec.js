// Chenburo, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuMS4uLi4uLjUuLi4xLi4uMi4uMi4uLi4uLi4uLj8uMy4uMi4ifX0',
  steps: [
    // 1
    { hint: "The block with 1 would grow too big.",
      set: [[0,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[2,2]] },
    // 3
    { hint: "The block with 1 would grow too big.",
      set: [[6,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[7,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[13,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[25,2]] },
    // 8
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[28,2]] },
    // 9
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[35,2]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 11
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[14,2]] },
    // 12
    { hint: "The block with 2 would grow too big.",
      set: [[21,2]] },
    // 13
    { hint: "The block with 2 would grow too big.",
      set: [[26,2]] },
    // 14
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 15
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 16
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[15,2]] },
    // 17
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 18
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 19
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 20
    { hint: "The block with 5 would grow too big.",
      set: [[11,2]] },
    // 21
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 22
    { hint: "The block with 2 would grow too big.",
      set: [[27,2]] },
    // 23
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[32,2]] },
    // 24
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[30,1]] },
    // 25
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 26
    { hint: "Suppose E4 is a shaded cell.\nThen F3 is a white cell, since the block with 2 would grow too big.\nThen F4 is a white cell, since this cell would join two blocks that each have a clue.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 27
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
