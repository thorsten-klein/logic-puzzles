// Arrow Maze, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NCwiZCI6IjM0NTY0NDQuMDIwMDIxNzAiLCJnIjoiMCwwLDAsMCwwLDAsMSwxNiwwLDksMTAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "2 follows 1, and only one free cell, C4, lies along the arrow of 1.",
      set: [[14,2]] },
    // 2
    { hint: "3 follows 2, and only one free cell, A2, lies along the arrow of 2.",
      set: [[4,3]] },
    // 3
    { hint: "11 follows 10, and only one free cell, C1, lies along the arrow of 10.",
      set: [[2,11]] },
    // 4
    { hint: "The numbers from 11 to 16 must chain along the arrows. 12 fits only in A3.",
      set: [[8,12]] },
    // 5
    { hint: "4 follows 3, and only one free cell, A4, lies along the arrow of 3.",
      set: [[12,4]] },
    // 6
    { hint: "13 follows 12, and only one free cell, A1, lies along the arrow of 12.",
      set: [[0,13]] },
    // 7
    { hint: "The numbers from 4 to 9 must chain along the arrows. 5 fits only in D4.",
      set: [[15,5]] },
    // 8
    { hint: "14 follows 13, and only one free cell, B2, lies along the arrow of 13.",
      set: [[5,14]] },
    // 9
    { hint: "8 comes just before 9, and only the arrow of B1 (a free cell) points at 9.",
      set: [[1,8]] },
    // 10
    { hint: "7 comes just before 8, and only the arrow of D1 (a free cell) points at 8.",
      set: [[3,7]] },
    // 11
    { hint: "6 lies on the arrow of 5 and its arrow points at 7. Only D3 does both.",
      set: [[11,6]] },
    // 12
    { hint: "15 lies on the arrow of 14 and its arrow points at 16. Only B4 does both.",
      set: [[13,15]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
