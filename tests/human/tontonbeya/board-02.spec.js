// Tontonbeya, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NSwiZyI6IjAyMDMwMzAzMDMwMjAyMDMwMzA0MDIwMjA1MDUwNTAyMDEwMTAxMDUwMjAwMDEwMTA1IiwidiI6IjIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTEifX0',
  steps: [
    // 1
    { hint: "The room at B4 can not follow the rules with a circle or a triangle at B4. So B4 is a square.",
      set: [[16,1]] },
    // 2
    { hint: "The room at B4 can not follow the rules with a circle or a triangle at C4. So C4 is a square.",
      set: [[17,1]] },
    // 3
    { hint: "The room at B4 can not follow the rules with a circle or a triangle at D4. So D4 is a square.",
      set: [[18,1]] },
    // 4
    { hint: "The room at B4 can not follow the rules with a circle or a triangle at C5. So C5 is a square.",
      set: [[22,1]] },
    // 5
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A2. So A2 is a circle.",
      set: [[5,2]] },
    // 6
    { hint: "The room at A1 can not follow the rules with a square or a triangle at B2. So B2 is a circle.",
      set: [[6,2]] },
    // 7
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A3. So A3 is a circle.",
      set: [[10,2]] },
    // 8
    { hint: "The room at A1 can not follow the rules with a square or a triangle at B3. So B3 is a circle.",
      set: [[11,2]] },
    // 9
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A4. So A4 is a circle.",
      set: [[15,2]] },
    // 10
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A5. So A5 is a circle.",
      set: [[20,2]] },
    // 11
    { hint: "The room at C3 can not follow the rules with a circle or a triangle at C3. So C3 is a square.",
      set: [[12,1]] },
    // 12
    { hint: "The room at C3 can not follow the rules with a circle or a triangle at D3. So D3 is a square.",
      set: [[13,1]] },
    // 13
    { hint: "The room at C3 can not follow the rules with a circle or a triangle at E3. So E3 is a square.",
      set: [[14,1]] },
    // 14
    { hint: "The room at C3 can not follow the rules with a circle or a triangle at E4. So E4 is a square.",
      set: [[19,1]] },
    // 15
    { hint: "The room at B5 can not follow the rules with a triangle at B5. B5 is a square or a circle.\nSuppose B5 is a square. Then:\nNow the room at B4 can not be filled by the rules.\nSo B5 is not a square.\nSo B5 is a circle.",
      set: [[21,2]] },
    // 16
    { hint: "Suppose B1 is a square. Then:\nThe room at B1 can not follow the rules with a circle or a triangle at C1. So C1 is a square.\nThe room at B1 can not follow the rules with a circle or a triangle at C2. So C2 is a square.\nNow the room at C3 can not be filled by the rules.\nSo B1 is not a square.\nSuppose B1 is a circle. Then:\nNow the room at A1 can not be filled by the rules.\nSo B1 is not a circle.\nSo B1 is a triangle.",
      set: [[1,3]] },
    // 17
    { hint: "The room at B1 can not follow the rules with a square or a circle at C1. So C1 is a triangle.",
      set: [[2,3]] },
    // 18
    { hint: "The room at B1 can not follow the rules with a square or a circle at D1. So D1 is a triangle.",
      set: [[3,3]] },
    // 19
    { hint: "The room at B1 can not follow the rules with a square or a circle at E1. So E1 is a triangle.",
      set: [[4,3]] },
    // 20
    { hint: "The room at B1 can not follow the rules with a square or a circle at C2. So C2 is a triangle.",
      set: [[7,3]] },
    // 21
    { hint: "The room at B1 can not follow the rules with a square or a circle at D2. So D2 is a triangle.",
      set: [[8,3]] },
    // 22
    { hint: "The room at E2 can not follow the rules with a circle at E2. E2 is a square or a triangle.\nSuppose E2 is a square. Then:\nNow the room at B1 can not be filled by the rules.\nSo E2 is not a square.\nSo E2 is a triangle.",
      set: [[9,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
