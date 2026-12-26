// Tontonbeya, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NywiZyI6IjBhMDYwNjA5MDkwMjAyMGEwYTA4MDQwMjAyMDIwYTBhMGEwMDAwMDIwMjAxMDEwYTAwMDAwMDBiMDEwMzAzMDAwNzA3MGIwNTA1MDUwMDA3MDcwNzA1MDUwNTAwMDcwNzA3IiwidiI6IjAzMDAwMDIwMDAwMDAwMDAwMDAwMDAwMTAwMzAwMzAwMDAwMjAwMDAwMDAwMDMyMDAiLCJwcmVzZXQiOiIwMDAwMzAwMDAxMjAwMDAwMDAwMDAzMDAwMDAwMDAyMDIwMjAwMDAwMDAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A1. So A1 is a square.",
      set: [[0,1]] },
    // 2
    { hint: "The room at F1 can not follow the rules with a square or a triangle at F1. So F1 is a circle.",
      set: [[5,2]] },
    // 3
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A2. So A2 is a square.",
      set: [[7,1]] },
    // 4
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at B2. So B2 is a square.",
      set: [[8,1]] },
    // 5
    { hint: "The room at B1 can not follow the rules with a square or a circle at C1. So C1 is a triangle.",
      set: [[2,3]] },
    // 6
    { hint: "The room at F1 can not follow the rules with a square or a triangle at E2. So E2 is a circle.",
      set: [[11,2]] },
    // 7
    { hint: "The room at D1 can not follow the rules with a square or a circle at D1. So D1 is a triangle.",
      set: [[3,3]] },
    // 8
    { hint: "The room at F1 can not follow the rules with a square or a triangle at F2. So F2 is a circle.",
      set: [[12,2]] },
    // 9
    { hint: "The room at F1 can not follow the rules with a square or a triangle at G2. So G2 is a circle.",
      set: [[13,2]] },
    // 10
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A3. So A3 is a square.",
      set: [[14,1]] },
    // 11
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at B3. So B3 is a square.",
      set: [[15,1]] },
    // 12
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at C3. So C3 is a square.",
      set: [[16,1]] },
    // 13
    { hint: "The room at D3 can not follow the rules with a square or a circle at D3. So D3 is a triangle.",
      set: [[17,3]] },
    // 14
    { hint: "The room at D3 can not follow the rules with a square or a circle at E3. So E3 is a triangle.",
      set: [[18,3]] },
    // 15
    { hint: "The room at F1 can not follow the rules with a square or a triangle at F3. So F3 is a circle.",
      set: [[19,2]] },
    // 16
    { hint: "The room at F1 can not follow the rules with a square or a triangle at G3. So G3 is a circle.",
      set: [[20,2]] },
    // 17
    { hint: "The room at A4 can not follow the rules with a square or a circle at B4. So B4 is a triangle.",
      set: [[22,3]] },
    // 18
    { hint: "The room at D3 can not follow the rules with a square or a circle at D4. So D4 is a triangle.",
      set: [[24,3]] },
    // 19
    { hint: "The room at D3 can not follow the rules with a square or a circle at E4. So E4 is a triangle.",
      set: [[25,3]] },
    // 20
    { hint: "The room at A4 can not follow the rules with a square or a circle at A5. So A5 is a triangle.",
      set: [[28,3]] },
    // 21
    { hint: "The room at D3 can not follow the rules with a square or a circle at D5. So D5 is a triangle.",
      set: [[31,3]] },
    // 22
    { hint: "The room at A6 can not follow the rules with a square or a triangle at B6. So B6 is a circle.",
      set: [[36,2]] },
    // 23
    { hint: "The room at A6 can not follow the rules with a square or a triangle at C6. So C6 is a circle.",
      set: [[37,2]] },
    // 24
    { hint: "The room at D3 can not follow the rules with a square or a circle at D6. So D6 is a triangle.",
      set: [[38,3]] },
    // 25
    { hint: "The room at E5 can not follow the rules with a square or a triangle at F5. So F5 is a circle.",
      set: [[33,2]] },
    // 26
    { hint: "The room at G4 can not follow the rules with a square or a circle at G4. So G4 is a triangle.",
      set: [[27,3]] },
    // 27
    { hint: "The room at E5 can not follow the rules with a square or a triangle at E6. So E6 is a circle.",
      set: [[39,2]] },
    // 28
    { hint: "The room at E5 can not follow the rules with a square or a triangle at F6. So F6 is a circle.",
      set: [[40,2]] },
    // 29
    { hint: "The room at E5 can not follow the rules with a square or a triangle at G6. So G6 is a circle.",
      set: [[41,2]] },
    // 30
    { hint: "The room at A6 can not follow the rules with a square or a triangle at B7. So B7 is a circle.",
      set: [[43,2]] },
    // 31
    { hint: "The room at A6 can not follow the rules with a square or a triangle at C7. So C7 is a circle.",
      set: [[44,2]] },
    // 32
    { hint: "The room at E5 can not follow the rules with a square or a triangle at F7. So F7 is a circle.",
      set: [[47,2]] },
    // 33
    { hint: "The room at E5 can not follow the rules with a square or a triangle at G7. So G7 is a circle.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
