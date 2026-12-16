// Arofuro, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NSwiZyI6Ii4uLi4uLi4uMy4uLmMzLi4uLi4uLi4uMy4iLCJ2IjoiMDA0MDAxMDAwMDAxMDAwMTQwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[0,4]] },
    // 2
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[1,2]] },
    // 3
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[3,2]] },
    // 4
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[4,3]] },
    // 5
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[9,2]] },
    // 6
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[10,4]] },
    // 7
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,3]] },
    // 8
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[20,4]] },
    // 9
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[21,1]] },
    // 10
    { hint: "Suppose ← here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is →.",
      set: [[6,4]] },
    // 11
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[7,2]] },
    // 12
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[17,1]] },
    // 13
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[22,4]] },
    // 14
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↑.",
      set: [[19,1]] },
    // 15
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[18,2]] },
    // 16
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
