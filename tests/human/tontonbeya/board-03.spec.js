// Tontonbeya, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NiwiZyI6IjAwMDAwMTAxMDEwMTA1MDAwNTAxMDQwMjA1MDUwNTAxMDQwNDA2MDYwNjA3MDcwNDA2MDYwODA3MDcwNzA2MDYwNjAzMDcwNyIsInYiOiIwMDAwMjAwMDAwMDAwMDAxMDEwMDAwMDAxMDEwMzAxMDAwMDAiLCJwcmVzZXQiOiIzMDAwMDAyMDAwMDIwMDAwMDAyMDAwMDAwMDAwMDAwMDAzMDAifX0',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a square or a circle at B1. So B1 is a triangle.",
      set: [[1,3]] },
    // 2
    { hint: "The room at C1 can not follow the rules with a square or a circle at C1. So C1 is a triangle.",
      set: [[2,3]] },
    // 3
    { hint: "The room at C1 can not follow the rules with a square or a circle at D1. So D1 is a triangle.",
      set: [[3,3]] },
    // 4
    { hint: "The room at C1 can not follow the rules with a square or a triangle at F1. So F1 is a circle.",
      set: [[5,2]] },
    // 5
    { hint: "The room at A1 can not follow the rules with a square or a circle at B2. So B2 is a triangle.",
      set: [[7,3]] },
    // 6
    { hint: "The room at A2 can not follow the rules with a square or a triangle at C2. So C2 is a circle.",
      set: [[8,2]] },
    // 7
    { hint: "The room at C1 can not follow the rules with a circle or a triangle at D2. So D2 is a square.",
      set: [[9,1]] },
    // 8
    { hint: "The room at A2 can not follow the rules with a square or a triangle at A3. So A3 is a circle.",
      set: [[12,2]] },
    // 9
    { hint: "The room at A2 can not follow the rules with a square or a triangle at B3. So B3 is a circle.",
      set: [[13,2]] },
    // 10
    { hint: "The room at A2 can not follow the rules with a square or a triangle at C3. So C3 is a circle.",
      set: [[14,2]] },
    // 11
    { hint: "The room at A4 can not follow the rules with a square or a triangle at B4. So B4 is a circle.",
      set: [[19,2]] },
    // 12
    { hint: "The room at A4 can not follow the rules with a square or a triangle at C4. So C4 is a circle.",
      set: [[20,2]] },
    // 13
    { hint: "The room at D4 can not follow the rules with a square or a circle at D4. So D4 is a triangle.",
      set: [[21,3]] },
    // 14
    { hint: "The room at D4 can not follow the rules with a square or a circle at E4. So E4 is a triangle.",
      set: [[22,3]] },
    // 15
    { hint: "The room at E2 can not follow the rules with a circle at E2. E2 is a square or a triangle.\nThe room at E2 can not follow the rules with a circle at E3. E3 is a square or a triangle.\nThe room at E2 can not follow the rules with a circle or a triangle at F4. So F4 is a square.",
      set: [[23,1]] },
    // 16
    { hint: "The room at A4 can not follow the rules with a square or a triangle at B5. So B5 is a circle.",
      set: [[25,2]] },
    // 17
    { hint: "The room at D4 can not follow the rules with a square or a circle at D5. So D5 is a triangle.",
      set: [[27,3]] },
    // 18
    { hint: "The room at D4 can not follow the rules with a square or a circle at F5. So F5 is a triangle.",
      set: [[29,3]] },
    // 19
    { hint: "The room at E2 can not follow the rules with a circle or a triangle at E2. So E2 is a square.",
      set: [[10,1]] },
    // 20
    { hint: "The room at E2 can not follow the rules with a circle or a triangle at E3. So E3 is a square.",
      set: [[16,1]] },
    // 21
    { hint: "The room at A4 can not follow the rules with a circle or a triangle at B6. So B6 is a square.",
      set: [[31,1]] },
    // 22
    { hint: "The room at A4 can not follow the rules with a circle or a triangle at C6. So C6 is a square.",
      set: [[32,1]] },
    // 23
    { hint: "The room at D4 can not follow the rules with a square or a circle at E6. So E6 is a triangle.",
      set: [[34,3]] },
    // 24
    { hint: "The room at D4 can not follow the rules with a square or a circle at F6. So F6 is a triangle.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
