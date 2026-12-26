// Chenburo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLjMuLi4uLjIuMi4uLi4uPy4uPy4uIn19',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[6,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[12,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[14,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 6
    { hint: "Suppose A1 is a white cell.\nNow the block of the 3 at A2 is closed too early. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 7
    { hint: "Suppose B1 is a white cell.\nNow the block of the 3 at A2 is closed too early. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 8
    { hint: "The block with 3 would grow too big.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose D2 is a white cell.\nNow the block of the 2 at D3 is closed too early. So D2 is a shaded cell.",
      set: [[8,1]] },
    // 10
    { hint: "The block with 2 would grow too big.",
      set: [[3,2]] },
    // 11
    { hint: "The block with 2 would grow too big.",
      set: [[7,2]] },
    // 12
    { hint: "The block with 2 would grow too big.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose E1 is a shaded cell.\nNow the block at E1 is closed without a clue. So E1 is a white cell.",
      set: [[4,2]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow the block of the 2 at B3 is closed too early. So B4 is a shaded cell.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
