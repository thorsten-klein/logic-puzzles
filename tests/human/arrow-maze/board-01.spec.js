// Arrow Maze, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6MywiZCI6Ii41NTA0MDIwNyIsImciOiI5LDAsMCwwLDAsMSwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "2 follows 1, and only one free cell, C1, lies along the arrow of 1.",
      set: [[2,2]] },
    // 2
    { hint: "The numbers from 2 to 9 must chain along the arrows. 5 fits only in B2.",
      set: [[4,5]] },
    // 3
    { hint: "3 follows 2, and only one free cell, A3, lies along the arrow of 2.",
      set: [[6,3]] },
    // 4
    { hint: "6 follows 5, and only one free cell, B3, lies along the arrow of 5.",
      set: [[7,6]] },
    // 5
    { hint: "4 lies on the arrow of 3 and its arrow points at 5. Only C3 does both.",
      set: [[8,4]] },
    // 6
    { hint: "7 follows 6, and only one free cell, B1, lies along the arrow of 6.",
      set: [[1,7]] },
    // 7
    { hint: "8 lies on the arrow of 7 and its arrow points at 9. Only A2 does both.",
      set: [[3,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
