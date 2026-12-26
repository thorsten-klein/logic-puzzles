// Chenburo, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuPy4uLi4_Li4uNC4uLi4zLj8uLi4uLi4uLi4uLj8_LjMuLi4iLCJwcmVzZXQiOiIwMDAxMDAwMDAwMDAxMDEwMDAwMDAxMDAxMTAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[0,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[7,2]] },
    // 3
    { hint: "The block with 3 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[9,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[11,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[13,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 8
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 9
    { hint: "The block with 3 would grow too big.",
      set: [[20,2]] },
    // 10
    { hint: "The block with 3 would grow too big.",
      set: [[22,2]] },
    // 11
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[23,2]] },
    // 12
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[26,2]] },
    // 13
    { hint: "The block with 3 would grow too big.",
      set: [[27,2]] },
    // 14
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[31,2]] },
    // 15
    { hint: "Suppose E1 is a white cell.\nNow the block of the 4 at E2 is closed too early. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 16
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose F1 is a white cell.\nNow the block of the 4 at E2 is closed too early. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 18
    { hint: "Suppose D6 is a white cell.\nNow the block of the 3 at C6 is closed too early. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 19
    { hint: "Suppose E6 is a white cell.\nNow the block of the 3 at C6 is closed too early. So E6 is a shaded cell.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
