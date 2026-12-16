// Arrow Maze, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NSwiZCI6IjM0NDQ0MTEzNTY0MTAuNTIxMzYwMjI3NzciLCJnIjoiMCwxNSwwLDAsMCwwLDAsMCwyMiwwLDAsMCwwLDI1LDEsMCwwLDAsOCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "2 follows 1, and only one free cell, C5, lies along the arrow of 1.",
      set: [[22,2]] },
    // 2
    { hint: "14 comes just before 15, and only the arrow of A2 (a free cell) points at 15.",
      set: [[5,14]] },
    // 3
    { hint: "The numbers from 22 to 25 must chain along the arrows. 23 fits only in C3.",
      set: [[12,23]] },
    // 4
    { hint: "24 lies on the arrow of 23 and its arrow points at 25. Only C2 does both.",
      set: [[7,24]] },
    // 5
    { hint: "Only 17 can sit in C1: the arrows link no other number through it. So C1 is 17.",
      set: [[2,17]] },
    // 6
    { hint: "16 lies on the arrow of 15 and its arrow points at 17. Only B2 does both.",
      set: [[6,16]] },
    // 7
    { hint: "18 follows 17, and only one free cell, C4, lies along the arrow of 17.",
      set: [[17,18]] },
    // 8
    { hint: "19 follows 18, and only one free cell, D5, lies along the arrow of 18.",
      set: [[23,19]] },
    // 9
    { hint: "13 comes just before 14, and only the arrow of E2 (a free cell) points at 14.",
      set: [[9,13]] },
    // 10
    { hint: "20 follows 19, and only one free cell, B3, lies along the arrow of 19.",
      set: [[11,20]] },
    // 11
    { hint: "21 lies on the arrow of 20 and its arrow points at 22. Only D1 does both.",
      set: [[3,21]] },
    // 12
    { hint: "Only 3 can sit in A3: the arrows link no other number through it. So A3 is 3.",
      set: [[10,3]] },
    // 13
    { hint: "Only 4 can sit in A5: the arrows link no other number through it. So A5 is 4.",
      set: [[20,4]] },
    // 14
    { hint: "Only 9 can sit in A4: the arrows link no other number through it. So A4 is 9.",
      set: [[15,9]] },
    // 15
    { hint: "The numbers from 9 to 13 must chain along the arrows. 11 fits only in E1.",
      set: [[4,11]] },
    // 16
    { hint: "12 lies on the arrow of 11 and its arrow points at 13. Only E4 does both.",
      set: [[19,12]] },
    // 17
    { hint: "10 lies on the arrow of 9 and its arrow points at 11. Only B4 does both.",
      set: [[16,10]] },
    // 18
    { hint: "Only 5 can sit in B5: the arrows link no other number through it. So B5 is 5.",
      set: [[21,5]] },
    // 19
    { hint: "6 follows 5, and only one free cell, E5, lies along the arrow of 5.",
      set: [[24,6]] },
    // 20
    { hint: "7 lies on the arrow of 6 and its arrow points at 8. Only A1 does both.",
      set: [[0,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
