// Chenburo, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIyLi4yLi4uLi4xLj8uLi4uLi4xLi4uMi4uIn19',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[4,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[8,2]] },
    // 3
    { hint: "The block with 1 would grow too big.",
      set: [[13,2]] },
    // 4
    { hint: "The block with 1 would grow too big.",
      set: [[14,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[17,2]] },
    // 6
    { hint: "The block with 1 would grow too big.",
      set: [[19,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[23,2]] },
    // 8
    { hint: "Suppose C1 is a white cell.\nNow the block of the 2 at D1 is closed too early. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 9
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[1,2]] },
    // 10
    { hint: "The block with 2 would grow too big.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose A2 is a white cell.\nNow the block of the 2 at A1 is closed too early. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 12
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[6,2]] },
    // 13
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[10,2]] },
    // 14
    { hint: "Suppose B5 is a white cell.\nNow the block of the 2 at C5 is closed too early. So B5 is a shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
