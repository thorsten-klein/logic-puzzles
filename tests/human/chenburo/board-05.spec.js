// Chenburo, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuLjIuLi4_Li4uLjUuLi4uLi4zLjIuMi4uLi4uLi4uLi4uLi4iLCJwcmVzZXQiOiIwMDAwMTEwMDAwMDAwMDAwMDEwMDAwMDAwMTAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[3,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[12,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[19,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[21,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[23,2]] },
    // 7
    { hint: "The block with 2 would grow too big.",
      set: [[26,2]] },
    // 8
    { hint: "Suppose E2 is a white cell.\nNow the block of the 5 at F2 is closed too early. So E2 is a shaded cell.",
      set: [[10,1]] },
    // 9
    { hint: "The block with 5 would grow too big.",
      set: [[9,2]] },
    // 10
    { hint: "Suppose C3 is a white cell.\nNow the block of the 2 at C4 is closed too early. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[8,2]] },
    // 12
    { hint: "The block with 2 would grow too big.",
      set: [[13,2]] },
    // 13
    { hint: "The block with 2 would grow too big.",
      set: [[15,2]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nNow the block of the 2 at C1 is closed too early. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[0,2]] },
    // 16
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose A5 is a white cell.\nNow the block of the 3 at A4 is closed too early. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 18
    { hint: "The block with 3 would grow too big.",
      set: [[30,2]] },
    // 19
    { hint: "The block with 3 would grow too big.",
      set: [[31,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the block of the 2 at E4 is closed too early. So E5 is a shaded cell.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
