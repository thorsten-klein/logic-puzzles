// Arofuro, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NCwiZyI6Ii4uLi5jLi4uLi4uLjIuLi4iLCJ2IjoiMDAwMDAwMDExMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,2]] },
    // 2
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[3,3]] },
    // 3
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↓.",
      set: [[0,2]] },
    // 4
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[6,3]] },
    // 5
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[11,3]] },
    // 6
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[15,1]] },
    // 7
    { hint: "Suppose ← here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is →.",
      set: [[14,4]] },
    // 8
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[5,1]] },
    // 9
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[9,2]] },
    // 10
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[10,1]] },
    // 11
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[13,3]] },
    // 12
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[1,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
