// Akiperago, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4_Li4zMi4uMi4uLj8uLi4uLi4uLi4uLjEuLi4yLi4uLi4uIiwicHJlc2V0IjoiMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMTEwIn19',
  steps: [
    // 1
    { hint: "This cell would join islands with different numbers.",
      set: [[3,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[7,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "This cell would join islands with different numbers.",
      set: [[10,2]] },
    // 5
    { hint: "The island with 2 would grow too big.",
      set: [[12,2]] },
    // 6
    { hint: "The island with 1 would grow too big.",
      set: [[19,2]] },
    // 7
    { hint: "The island with 1 would grow too big.",
      set: [[24,2]] },
    // 8
    { hint: "The island with 1 would grow too big.",
      set: [[26,2]] },
    // 9
    { hint: "The island with 2 would grow too big.",
      set: [[28,2]] },
    // 10
    { hint: "The island with 1 would grow too big.",
      set: [[31,2]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose A1 is a white cell.\nNow the island of 2 at A2 is closed too early. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 13
    { hint: "The island with 2 would grow too big.",
      set: [[1,2]] },
    // 14
    { hint: "Suppose F2 is a white cell.\nNow the island of 3 at E1 is closed too early. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 15
    { hint: "The island with 3 would grow too big.",
      set: [[17,2]] },
    // 16
    { hint: "Suppose D3 is a white cell.\nNow the island of 2 at D2 is closed too early. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 17
    { hint: "The island with 2 would grow too big.",
      set: [[14,2]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[16,2]] },
    // 19
    { hint: "The island with 2 would grow too big.",
      set: [[21,2]] },
    // 20
    { hint: "Suppose F4 is a white cell.\nNow the island of 2 at F5 is closed too early. So F4 is a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
