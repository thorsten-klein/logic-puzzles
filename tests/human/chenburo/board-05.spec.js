// Chenburo, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uLjExLi4uLi4uLi4zLjMuMy4uLi4uLi4zLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The block with 1 would grow too big.",
      set: [[0,2]] },
    // 2
    { hint: "The block with 1 would grow too big.",
      set: [[4,2]] },
    // 3
    { hint: "The block with 1 would grow too big.",
      set: [[7,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[11,2]] },
    // 5
    { hint: "The block with 1 would grow too big.",
      set: [[12,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 9
    { hint: "Suppose E5 is a shaded cell.\nThen E4 and F5 are white cells, since this cell would join two blocks that each have a clue.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 12
    { hint: "The block with 3 would grow too big.",
      set: [[3,2]] },
    // 13
    { hint: "The block with 3 would grow too big.",
      set: [[8,2]] },
    // 14
    { hint: "The block with 3 would grow too big.",
      set: [[14,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[25,1]] },
    // 17
    { hint: "The block with 3 would grow too big.",
      set: [[18,2]] },
    // 18
    { hint: "The block with 3 would grow too big.",
      set: [[20,2]] },
    // 19
    { hint: "The block with 3 would grow too big.",
      set: [[24,2]] },
    // 20
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[26,2]] },
    // 21
    { hint: "The block with 3 would grow too big.",
      set: [[31,2]] },
    // 22
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 24
    { hint: "Suppose F6 is a shaded cell.\nThen F5 and E6 are white cells, since the block with 3 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[29,1]] },
    // 26
    { hint: "The block with 3 would grow too big.",
      set: [[22,2]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
