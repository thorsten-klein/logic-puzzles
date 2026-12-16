// Arofuro, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NSwiZyI6Ii4uLmYuLi4uLjMuLi4uLi4uLi4xLi4uMi4iLCJ2IjoiMDQwMDAwMjAwMDEwMDAwMDAwMjAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[0,2]] },
    // 2
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,2]] },
    // 3
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[5,4]] },
    // 4
    { hint: "Suppose ← here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is →.",
      set: [[11,4]] },
    // 5
    { hint: "Suppose ← here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is →.",
      set: [[7,4]] },
    // 6
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[8,1]] },
    // 7
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[4,2]] },
    // 8
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[13,4]] },
    // 9
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,1]] },
    // 10
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[24,1]] },
    // 11
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[12,1]] },
    // 12
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is →.",
      set: [[15,4]] },
    // 13
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[20,1]] },
    // 14
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[16,1]] },
    // 15
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[17,3]] },
    // 16
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[21,3]] },
    // 17
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[22,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
