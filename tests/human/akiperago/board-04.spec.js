// Akiperago, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiPy4_Li4uLjIuLi4uLi4uLi4yLi4uLj8uMy4_Li4uLi4uMi4uIiwicHJlc2V0IjoiMDAwMTAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[1,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[6,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "The island with 2 would grow too big.",
      set: [[16,2]] },
    // 5
    { hint: "The island with 2 would grow too big.",
      set: [[23,2]] },
    // 6
    { hint: "The island with 3 would grow too big.",
      set: [[25,2]] },
    // 7
    { hint: "The island with 2 would grow too big.",
      set: [[27,2]] },
    // 8
    { hint: "The island with 2 would grow too big.",
      set: [[32,2]] },
    // 9
    { hint: "Suppose F2 is a white cell.\nNow the island of 2 at F3 is closed too early. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 10
    { hint: "The island with 2 would grow too big.",
      set: [[5,2]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[10,2]] },
    // 12
    { hint: "Suppose B3 is a white cell.\nNow the island of 2 at B2 is closed too early. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 13
    { hint: "The island with 2 would grow too big.",
      set: [[12,2]] },
    // 14
    { hint: "The island with 2 would grow too big.",
      set: [[14,2]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[19,2]] },
    // 16
    { hint: "Suppose E6 is a white cell.\nNow the island of 2 at D6 is closed too early. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 17
    { hint: "The island with 2 would grow too big.",
      set: [[28,2]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[35,2]] },
    // 19
    { hint: "Suppose A4 is a shaded cell.\nThen A6 is a white cell, since the island with 3 would grow too big.\nNow the island of 3 at A4 is closed too early. So A4 is a white cell.",
      set: [[18,2]] },
    // 20
    { hint: "Suppose A6 is a white cell.\nNow the island of 3 at A5 is closed too early. So A6 is a shaded cell.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
