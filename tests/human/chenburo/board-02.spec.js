// Chenburo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIzLi4uMS4uLi4uLjIuMi4uLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "The block with 1 would grow too big.",
      set: [[3,2]] },
    // 2
    { hint: "The block with 1 would grow too big.",
      set: [[9,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[12,2]] },
    // 4
    { hint: "Suppose B2 is a shaded cell.\nThen B1 and A2 are white cells, since this cell would join two blocks that each have a clue.\nThen C2, A3 and B4 are white cells, since the block with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose A4 is a shaded cell.\nThen A3 and B4 are white cells, since the block with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 7
    { hint: "Suppose C2 is a shaded cell.\nThen C1 is a white cell, since the block with 3 would grow too big.\nThen D2 is a white cell, since the block with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 9
    { hint: "The block with 3 would grow too big.",
      set: [[2,2]] },
    // 10
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 11
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 12
    { hint: "The block with 2 would grow too big.",
      set: [[17,2]] },
    // 13
    { hint: "The block with 2 would grow too big.",
      set: [[21,2]] },
    // 14
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[20,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
