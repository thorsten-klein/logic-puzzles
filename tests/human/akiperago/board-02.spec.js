// Akiperago, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMi4uLjEuLjMuLi4uLjQuLjIxLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This cell would join islands with different numbers.",
      set: [[2,2]] },
    // 2
    { hint: "The island with 1 would grow too big.",
      set: [[6,2]] },
    // 3
    { hint: "This cell would join islands with different numbers.",
      set: [[8,2]] },
    // 4
    { hint: "This cell would join islands with different numbers.",
      set: [[11,2]] },
    // 5
    { hint: "The island with 1 would grow too big.",
      set: [[12,2]] },
    // 6
    { hint: "This cell would join islands with different numbers.",
      set: [[15,2]] },
    // 7
    { hint: "This cell would join islands with different numbers.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose E1 is a white cell.\nNow the island of 2 at D1 is closed too early. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 9
    { hint: "The island with 2 would grow too big.",
      set: [[9,2]] },
    // 10
    { hint: "Suppose A2 is a white cell.\nNow the island of 3 at A3 is closed too early. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 11
    { hint: "Suppose A1 is a white cell.\nNow the island of 3 at A2 is closed too early. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 12
    { hint: "The island with 3 would grow too big.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nNow the island of 4 at B4 is closed too early. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 14
    { hint: "This cell would join islands with different numbers.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose C5 is a white cell.\nNow the island of 4 at B4 is closed too early. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 16
    { hint: "Suppose D5 is a white cell.\nNow the island of 4 at B4 is closed too early. So D5 is a shaded cell.",
      set: [[23,1]] },
    // 17
    { hint: "This cell would join islands with different numbers.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose E3 is a white cell.\nNow the island of 2 at E4 is closed too early. So E3 is a shaded cell.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
