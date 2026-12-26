// Tontonbeya, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6OCwiZyI6IjA5MGYwZjBmMGYwYjBiMDAwODA1MDUwNTBiMGIwMDAwMDgwODA1MDUwNTBiMGIwMDA4MDEwYTA1MGUwYjBlMGUwYzA2MGEwYTBlMGUwZTBlMGMwNjBhMDcwNzBlMGUwMzA0MDQwNDA3MDcwNzBkMGQwMjAyMDIwNzA3MDcwZDBkIiwidiI6IjAwMDAwMzAwMDAwMDAwMDEwMDAwMDAwMDAwMjAwMDAwMDAwMDIwMzEyMDAxMDAwMDAwMDAwMDAwMTAwMDEwMjIiLCJwcmVzZXQiOiIxMTAwMDAwMDIzMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAxMDAwMDAwMDMwMDMwMDIzMDAwMDAyMDAwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at C1. So C1 is a square.",
      set: [[2,1]] },
    // 2
    { hint: "The room at F1 can not follow the rules with a square or a circle at G1. So G1 is a triangle.",
      set: [[6,3]] },
    // 3
    { hint: "The room at H1 can not follow the rules with a circle or a triangle at H1. So H1 is a square.",
      set: [[7,1]] },
    // 4
    { hint: "The room at B2 can not follow the rules with a square or a circle at C2. So C2 is a triangle.",
      set: [[10,3]] },
    // 5
    { hint: "The room at B2 can not follow the rules with a square or a circle at D2. So D2 is a triangle.",
      set: [[11,3]] },
    // 6
    { hint: "The room at F1 can not follow the rules with a square or a circle at E2. So E2 is a triangle.",
      set: [[12,3]] },
    // 7
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at D1. So D1 is a square.",
      set: [[3,1]] },
    // 8
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at E1. So E1 is a square.",
      set: [[4,1]] },
    // 9
    { hint: "The room at F1 can not follow the rules with a square or a circle at F2. So F2 is a triangle.",
      set: [[13,3]] },
    // 10
    { hint: "The room at H1 can not follow the rules with a circle or a triangle at G2. So G2 is a square.",
      set: [[14,1]] },
    // 11
    { hint: "The room at A2 can not follow the rules with a square or a triangle at A3. So A3 is a circle.",
      set: [[16,2]] },
    // 12
    { hint: "The room at A2 can not follow the rules with a square or a triangle at B3. So B3 is a circle.",
      set: [[17,2]] },
    // 13
    { hint: "The room at B2 can not follow the rules with a square or a circle at C3. So C3 is a triangle.",
      set: [[18,3]] },
    // 14
    { hint: "The room at B2 can not follow the rules with a square or a circle at D3. So D3 is a triangle.",
      set: [[19,3]] },
    // 15
    { hint: "The room at B2 can not follow the rules with a square or a circle at E3. So E3 is a triangle.",
      set: [[20,3]] },
    // 16
    { hint: "The room at F1 can not follow the rules with a square or a circle at F3. So F3 is a triangle.",
      set: [[21,3]] },
    // 17
    { hint: "The room at F1 can not follow the rules with a square or a circle at G3. So G3 is a triangle.",
      set: [[22,3]] },
    // 18
    { hint: "The room at H1 can not follow the rules with a circle or a triangle at H3. So H3 is a square.",
      set: [[23,1]] },
    // 19
    { hint: "The room at A2 can not follow the rules with a square or a triangle at A4. So A4 is a circle.",
      set: [[24,2]] },
    // 20
    { hint: "The room at B2 can not follow the rules with a square or a circle at D4. So D4 is a triangle.",
      set: [[27,3]] },
    // 21
    { hint: "The room at E4 can not follow the rules with a square or a triangle at E4. So E4 is a circle.",
      set: [[28,2]] },
    // 22
    { hint: "The room at F1 can not follow the rules with a square or a circle at F4. So F4 is a triangle.",
      set: [[29,3]] },
    // 23
    { hint: "The room at E4 can not follow the rules with a circle or a triangle at G4. So G4 is a square.",
      set: [[30,1]] },
    // 24
    { hint: "The room at E4 can not follow the rules with a circle or a triangle at H4. So H4 is a square.",
      set: [[31,1]] },
    // 25
    { hint: "The room at A5 can not follow the rules with a square or a triangle at A5. So A5 is a circle.",
      set: [[32,2]] },
    // 26
    { hint: "The room at C4 can not follow the rules with a square or a triangle at C5. So C5 is a circle.",
      set: [[34,2]] },
    // 27
    { hint: "The room at C4 can not follow the rules with a square or a triangle at D5. So D5 is a circle.",
      set: [[35,2]] },
    // 28
    { hint: "The room at E4 can not follow the rules with a square or a triangle at F5. So F5 is a circle.",
      set: [[37,2]] },
    // 29
    { hint: "The room at C4 can not follow the rules with a square or a triangle at C6. So C6 is a circle.",
      set: [[42,2]] },
    // 30
    { hint: "The room at E4 can not follow the rules with a square or a circle at F6. So F6 is a triangle.",
      set: [[45,3]] },
    // 31
    { hint: "The room at E4 can not follow the rules with a square or a circle at G6. So G6 is a triangle.",
      set: [[46,3]] },
    // 32
    { hint: "The room at A7 can not follow the rules with a square or a circle at B7. So B7 is a triangle.",
      set: [[49,3]] },
    // 33
    { hint: "The room at A7 can not follow the rules with a square or a circle at C7. So C7 is a triangle.",
      set: [[50,3]] },
    // 34
    { hint: "The room at D6 can not follow the rules with a circle or a triangle at D7. So D7 is a square.",
      set: [[51,1]] },
    // 35
    { hint: "The room at D6 can not follow the rules with a square or a circle at E7. So E7 is a triangle.",
      set: [[52,3]] },
    // 36
    { hint: "The room at D6 can not follow the rules with a square or a circle at F7. So F7 is a triangle.",
      set: [[53,3]] },
    // 37
    { hint: "The room at G7 can not follow the rules with a square or a triangle at H7. So H7 is a circle.",
      set: [[55,2]] },
    // 38
    { hint: "The room at A8 can not follow the rules with a circle or a triangle at B8. So B8 is a square.",
      set: [[57,1]] },
    // 39
    { hint: "The room at A8 can not follow the rules with a circle or a triangle at C8. So C8 is a square.",
      set: [[58,1]] },
    // 40
    { hint: "The room at D6 can not follow the rules with a square or a circle at F8. So F8 is a triangle.",
      set: [[61,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
