// Tontonbeya, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NCwiZyI6IjAwMDEwMTAxMDAwMTAxMDEwMDAxMDEwMzAwMDEwMjAyIiwidiI6IjAwMDEwMDAwMDAyMDAwMDEiLCJwcmVzZXQiOiIxMDAwMDAwMDMwMDEwMDIwIn19',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A2. So A2 is a square.",
      set: [[4,1]] },
    // 2
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at B1. So B1 is a square.",
      set: [[1,1]] },
    // 3
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at C1. So C1 is a square.",
      set: [[2,1]] },
    // 4
    { hint: "The room at B1 can not follow the rules with a square or a circle at B2. So B2 is a triangle.",
      set: [[5,3]] },
    // 5
    { hint: "The room at B1 can not follow the rules with a square or a triangle at C2. So C2 is a circle.",
      set: [[6,2]] },
    // 6
    { hint: "The room at B1 can not follow the rules with a square or a triangle at D2. So D2 is a circle.",
      set: [[7,2]] },
    // 7
    { hint: "The room at B1 can not follow the rules with a square or a circle at B3. So B3 is a triangle.",
      set: [[9,3]] },
    // 8
    { hint: "The room at A1 can not follow the rules with a square or a circle at A4. So A4 is a triangle.",
      set: [[12,3]] },
    // 9
    { hint: "The room at B1 can not follow the rules with a square or a circle at B4. So B4 is a triangle.",
      set: [[13,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
