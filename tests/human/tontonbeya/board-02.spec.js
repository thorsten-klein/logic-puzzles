// Tontonbeya, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NSwiZyI6IjAyMDQwNTA1MDUwMjAzMDUwNTAwMDIwMzAwMDAwMDAxMDEwMDAwMDAwMTAwMDAwMDAwIiwidiI6IjAwMjAwMDAwMDAwMjMwMDAwMDMwMDAwMDAiLCJwcmVzZXQiOiIwMTAwMDEwMDAzMDAwMDAzMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A1. So A1 is a square.",
      set: [[0,1]] },
    // 2
    { hint: "The room at C1 can not follow the rules with a square or a triangle at D1. So D1 is a circle.",
      set: [[3,2]] },
    // 3
    { hint: "The room at C1 can not follow the rules with a square or a triangle at E1. So E1 is a circle.",
      set: [[4,2]] },
    // 4
    { hint: "The room at C1 can not follow the rules with a square or a triangle at C2. So C2 is a circle.",
      set: [[7,2]] },
    // 5
    { hint: "The room at B2 can not follow the rules with a square or a triangle at B2. So B2 is a circle.",
      set: [[6,2]] },
    // 6
    { hint: "The room at C1 can not follow the rules with a square or a triangle at D2. So D2 is a circle.",
      set: [[8,2]] },
    // 7
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A3. So A3 is a square.",
      set: [[10,1]] },
    // 8
    { hint: "The room at E2 can not follow the rules with a square or a circle at D3. So D3 is a triangle.",
      set: [[13,3]] },
    // 9
    { hint: "The room at E2 can not follow the rules with a square or a circle at E3. So E3 is a triangle.",
      set: [[14,3]] },
    // 10
    { hint: "The room at A4 can not follow the rules with a square or a circle at B4. So B4 is a triangle.",
      set: [[16,3]] },
    // 11
    { hint: "The room at E2 can not follow the rules with a square or a circle at C4. So C4 is a triangle.",
      set: [[17,3]] },
    // 12
    { hint: "The room at E2 can not follow the rules with a square or a circle at E4. So E4 is a triangle.",
      set: [[19,3]] },
    // 13
    { hint: "The room at A4 can not follow the rules with a square or a circle at A5. So A5 is a triangle.",
      set: [[20,3]] },
    // 14
    { hint: "The room at E2 can not follow the rules with a square or a circle at B5. So B5 is a triangle.",
      set: [[21,3]] },
    // 15
    { hint: "The room at E2 can not follow the rules with a square or a circle at C5. So C5 is a triangle.",
      set: [[22,3]] },
    // 16
    { hint: "The room at E2 can not follow the rules with a square or a circle at D5. So D5 is a triangle.",
      set: [[23,3]] },
    // 17
    { hint: "The room at E2 can not follow the rules with a square or a circle at E5. So E5 is a triangle.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
