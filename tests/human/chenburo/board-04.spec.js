// Chenburo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIuMi4uLi4uLjMuMS4uLi4uLjQuLi4_Li4uMi4uLi4uLjEuLi4iLCJwcmVzZXQiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[2,2]] },
    // 2
    { hint: "The block with 1 would grow too big.",
      set: [[4,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[7,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[9,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[11,2]] },
    // 6
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 7
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[26,2]] },
    // 8
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[31,2]] },
    // 9
    { hint: "The block with 1 would grow too big.",
      set: [[33,2]] },
    // 10
    { hint: "Suppose A1 is a white cell.\nNow the block of the 2 at B1 is closed too early. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 11
    { hint: "The block with 2 would grow too big.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose D1 is a shaded cell.\nNow the block at D1 is closed without a clue. So D1 is a white cell.",
      set: [[3,2]] },
    // 13
    { hint: "Suppose F1 is a shaded cell.\nNow the block at F1 is closed without a clue. So F1 is a white cell.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose C3 is a white cell.\nNow the block of the 3 at C2 is closed too early. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 15
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[15,2]] },
    // 16
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[20,2]] },
    // 17
    { hint: "Suppose B3 is a white cell.\nNow the block of the 3 at C2 is closed too early. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 18
    { hint: "The block with 3 would grow too big.",
      set: [[12,2]] },
    // 19
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[19,2]] },
    // 20
    { hint: "Suppose F4 is a white cell.\nNow the block of the 4 at F3 is closed too early. So F4 is a shaded cell.",
      set: [[23,1]] },
    // 21
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[22,2]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nNow the block of the 2 at B5 is closed too early. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 23
    { hint: "The block with 2 would grow too big.",
      set: [[18,2]] },
    // 24
    { hint: "The block with 2 would grow too big.",
      set: [[30,2]] },
    // 25
    { hint: "Suppose F5 is a white cell.\nNow the block of the 4 at F3 is closed too early. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 26
    { hint: "Suppose F6 is a white cell.\nNow the block of the 4 at F3 is closed too early. So F6 is a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
