// Arrow Maze, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NiwiZCI6IjQyMzY0NDQwNDE0MDIuNDU0MDE0Nzc0NDE3MDA1NDAwMTI2NiIsImciOiIwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDM2LDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDM0LDAsMCwwLDI2LDcsMCwwLDE5LDAifX0',
  steps: [
    // 1
    { hint: "35 lies on the arrow of 34 and its arrow points at 36. Only C4 does both.",
      set: [[20,35]] },
    // 2
    { hint: "The numbers from 1 to 7 must chain along the arrows. 6 fits only in F6.",
      set: [[35,6]] },
    // 3
    { hint: "The numbers from 19 to 26 must chain along the arrows. 20 fits only in C6.",
      set: [[32,20]] },
    // 4
    { hint: "The numbers from 20 to 26 must chain along the arrows. 21 fits only in D5.",
      set: [[27,21]] },
    // 5
    { hint: "Only 8 can sit in B2: the arrows link no other number through it. So B2 is 8.",
      set: [[7,8]] },
    // 6
    { hint: "9 follows 8, and only one free cell, B1, lies along the arrow of 8.",
      set: [[1,9]] },
    // 7
    { hint: "The numbers from 9 to 19 must chain along the arrows. 10 fits only in D1.",
      set: [[3,10]] },
    // 8
    { hint: "The numbers from 21 to 26 must chain along the arrows. 22 fits only in D4.",
      set: [[21,22]] },
    // 9
    { hint: "The numbers from 22 to 26 must chain along the arrows. 23 fits only in A1.",
      set: [[0,23]] },
    // 10
    { hint: "11 follows 10, and only one free cell, C1, lies along the arrow of 10.",
      set: [[2,11]] },
    // 11
    { hint: "The numbers from 11 to 19 must chain along the arrows. 12 fits only in D2.",
      set: [[9,12]] },
    // 12
    { hint: "13 follows 12, and only one free cell, E1, lies along the arrow of 12.",
      set: [[4,13]] },
    // 13
    { hint: "The numbers from 13 to 19 must chain along the arrows. 14 fits only in E2.",
      set: [[10,14]] },
    // 14
    { hint: "The numbers from 14 to 19 must chain along the arrows. 15 fits only in E3.",
      set: [[16,15]] },
    // 15
    { hint: "The numbers from 15 to 19 must chain along the arrows. 16 fits only in E4.",
      set: [[22,16]] },
    // 16
    { hint: "17 follows 16, and only one free cell, E5, lies along the arrow of 16.",
      set: [[28,17]] },
    // 17
    { hint: "18 lies on the arrow of 17 and its arrow points at 19. Only D6 does both.",
      set: [[33,18]] },
    // 18
    { hint: "The numbers from 23 to 26 must chain along the arrows. 24 fits only in A3.",
      set: [[12,24]] },
    // 19
    { hint: "25 lies on the arrow of 24 and its arrow points at 26. Only D3 does both.",
      set: [[15,25]] },
    // 20
    { hint: "The numbers from 26 to 34 must chain along the arrows. 27 fits only in A2.",
      set: [[6,27]] },
    // 21
    { hint: "The numbers from 27 to 34 must chain along the arrows. 28 fits only in A5.",
      set: [[24,28]] },
    // 22
    { hint: "The numbers from 28 to 34 must chain along the arrows. 29 fits only in B4.",
      set: [[19,29]] },
    // 23
    { hint: "30 follows 29, and only one free cell, B5, lies along the arrow of 29.",
      set: [[25,30]] },
    // 24
    { hint: "31 follows 30, and only one free cell, A4, lies along the arrow of 30.",
      set: [[18,31]] },
    // 25
    { hint: "32 follows 31, and only one free cell, C2, lies along the arrow of 31.",
      set: [[8,32]] },
    // 26
    { hint: "33 lies on the arrow of 32 and its arrow points at 34. Only C3 does both.",
      set: [[14,33]] },
    // 27
    { hint: "Only 5 can sit in F5: the arrows link no other number through it. So F5 is 5.",
      set: [[29,5]] },
    // 28
    { hint: "Only 4 can sit in F4: the arrows link no other number through it. So F4 is 4.",
      set: [[23,4]] },
    // 29
    { hint: "3 comes just before 4, and only the arrow of F1 (a free cell) points at 4.",
      set: [[5,3]] },
    // 30
    { hint: "2 lies on the arrow of 1 and its arrow points at 3. Only F2 does both.",
      set: [[11,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
