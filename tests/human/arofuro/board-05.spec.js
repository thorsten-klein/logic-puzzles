// Arofuro, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arofuro', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJvZnVybyIsImQiOnsibiI6NSwiZyI6Ii4uLi4uLi4uLi42MC4uLi40Li4uLi4uLmIiLCJ2IjoiMDAwMDAwMDA0MDAwMDAwMTAyMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[20,4]] },
    // 2
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[21,1]] },
    // 3
    { hint: "Suppose ↓ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is →.",
      set: [[0,4]] },
    // 4
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[1,2]] },
    // 5
    { hint: "Suppose ← here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↓.",
      set: [[3,2]] },
    // 6
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[4,3]] },
    // 7
    { hint: "Suppose ↑ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↓.",
      set: [[5,2]] },
    // 8
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[6,3]] },
    // 9
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[2,3]] },
    // 10
    { hint: "Only ↓ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[7,2]] },
    // 11
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[12,4]] },
    // 12
    { hint: "Suppose ↑ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↓.",
      set: [[9,2]] },
    // 13
    { hint: "Only ← fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,3]] },
    // 14
    { hint: "Suppose ↑ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↓.",
      set: [[13,2]] },
    // 15
    { hint: "Suppose → here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ←.",
      set: [[22,3]] },
    // 16
    { hint: "Only → fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[18,4]] },
    // 17
    { hint: "Only ↑ fits here: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop.",
      set: [[23,1]] },
    // 18
    { hint: "Suppose ↑ here. Then the arrows can not follow the rules: equal arrows may not touch, and each number gets just its count of arrows, and arrows may not leave the grid or run in a loop. So this is ↓.",
      set: [[19,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
