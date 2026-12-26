// Akiperago, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uLi40Li4uMi4uLj8uLjIuLi4_LjMuLiJ9fQ',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[14,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[15,2]] },
    // 4
    { hint: "This cell would join islands with different numbers.",
      set: [[17,2]] },
    // 5
    { hint: "This cell would join islands with different numbers.",
      set: [[21,2]] },
    // 6
    { hint: "Suppose E1 is a white cell.\nNow the island of 2 at E2 is closed too early. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 7
    { hint: "The island with 2 would grow too big.",
      set: [[3,2]] },
    // 8
    { hint: "Suppose B3 is a white cell.\nNow the island of 2 at B4 is closed too early. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 9
    { hint: "This cell would join islands with different numbers.",
      set: [[6,2]] },
    // 10
    { hint: "This cell would join islands with different numbers.",
      set: [[10,2]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[12,2]] },
    // 12
    { hint: "Suppose A1 is a white cell.\nNow the island of 4 at A2 is closed too early. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 13
    { hint: "Suppose B1 is a white cell.\nNow the island of 4 at A1 is closed too early. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 14
    { hint: "Suppose C1 is a white cell.\nNow the island of 4 at A1 is closed too early. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 15
    { hint: "The island with 4 would grow too big.",
      set: [[7,2]] },
    // 16
    { hint: "Suppose D5 is a white cell.\nNow the island of 3 at C5 is closed too early. So D5 is a shaded cell.",
      set: [[23,1]] },
    // 17
    { hint: "The island with 3 would grow too big.",
      set: [[18,2]] },
    // 18
    { hint: "Suppose E5 is a white cell.\nNow the island of 3 at C5 is closed too early. So E5 is a shaded cell.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
