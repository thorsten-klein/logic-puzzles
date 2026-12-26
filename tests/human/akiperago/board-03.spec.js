// Akiperago, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLjMuLjIuLi4uLi4_LjIuLi4uLi4uMS4yLjIuLi4uLi4xLj8uIn19',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[5,2]] },
    // 2
    { hint: "This cell would join islands with different numbers.",
      set: [[7,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[10,2]] },
    // 4
    { hint: "The island with 1 would grow too big.",
      set: [[15,2]] },
    // 5
    { hint: "The island with 2 would grow too big.",
      set: [[17,2]] },
    // 6
    { hint: "The island with 2 would grow too big.",
      set: [[19,2]] },
    // 7
    { hint: "The island with 1 would grow too big.",
      set: [[20,2]] },
    // 8
    { hint: "This cell would join islands with different numbers.",
      set: [[22,2]] },
    // 9
    { hint: "This cell would join islands with different numbers.",
      set: [[26,2]] },
    // 10
    { hint: "The island with 1 would grow too big.",
      set: [[27,2]] },
    // 11
    { hint: "This cell would join islands with different numbers.",
      set: [[31,2]] },
    // 12
    { hint: "The island with 1 would grow too big.",
      set: [[33,2]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nNow the island of 2 at E1 is closed too early. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 14
    { hint: "This cell would join islands with different numbers.",
      set: [[2,2]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose A1 is a white cell.\nNow the island of 3 at B1 is closed too early. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 17
    { hint: "Suppose A2 is a white cell.\nNow the island of 3 at A1 is closed too early. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 18
    { hint: "This cell would join islands with different numbers.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose C3 is a white cell.\nNow the island of 2 at B3 is closed too early. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 20
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 21
    { hint: "Suppose A5 is a white cell.\nNow the island of 2 at B5 is closed too early. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 22
    { hint: "The island with 2 would grow too big.",
      set: [[18,2]] },
    // 23
    { hint: "The island with 2 would grow too big.",
      set: [[30,2]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nNow the island of 2 at F4 is closed too early. So F5 is a shaded cell.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
