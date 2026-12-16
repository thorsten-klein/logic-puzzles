// Arofuro, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NCwiZyI6Ii4uLjIuYy4uLi4uLi4uLi4iLCJ2IjoiMDAwMDIwMjAwMDAwMDMwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[0,4]] },
    // 2
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[1,2]] },
    // 3
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[8,4]] },
    // 4
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose ← here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[7,1]] },
    // 6
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,4]] },
    // 7
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[9,1]] },
    // 8
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[10,3]] },
    // 9
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[11,2]] },
    // 10
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,1]] },
    // 11
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
