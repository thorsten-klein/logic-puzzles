// Tontonbeya, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NiwiZyI6IjAwMDAwNDA0MDMwMzAwMDAwNDA0MDQwMzA3MDYwNDA0MDQwNTA3MDcwNDAyMDEwNTA3MDcwMjAyMDgwODA3MDIwMjAyMDgwOCIsInYiOiIxMzAwMDAwMDAwMDAwMDAzMDAwMDMwMDAwMDAwMTAwMDMwMDAifX0',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A2. So A2 is a square.",
      set: [[6,1]] },
    // 2
    { hint: "The room at A1 can not follow the rules with a square or a circle at B2. So B2 is a triangle.",
      set: [[7,3]] },
    // 3
    { hint: "The room at D4 can not follow the rules with a square or a circle at B6. So B6 is a triangle.",
      set: [[31,3]] },
    // 4
    { hint: "The room at C1 can not follow the rules with a square or a circle at C3. So C3 is a triangle.",
      set: [[14,3]] },
    // 5
    { hint: "Suppose A3 is a circle. Then:\nNow the room at A1 can not be filled by the rules.\nSo A3 is not a circle.\nSuppose A3 is a triangle. Then:\nNow the room at A1 can not be filled by the rules.\nSo A3 is not a triangle.\nSo A3 is a square.",
      set: [[12,1]] },
    // 6
    { hint: "The room at A3 can not follow the rules with a circle or a triangle at A4. So A4 is a square.",
      set: [[18,1]] },
    // 7
    { hint: "The room at B3 can not follow the rules with a triangle at B3. B3 is a square or a circle.\nSuppose B3 is a square. Then:\nNow the room at A3 can not be filled by the rules.\nSo B3 is not a square.\nSo B3 is a circle.",
      set: [[13,2]] },
    // 8
    { hint: "The room at A3 can not follow the rules with a triangle at B4. B4 is a square or a circle.\nSuppose B4 is a square. Then:\nNow the room at B3 can not be filled by the rules.\nSo B4 is not a square.\nSo B4 is a circle.",
      set: [[19,2]] },
    // 9
    { hint: "The room at A3 can not follow the rules with a square or a circle at A5. So A5 is a triangle.",
      set: [[24,3]] },
    // 10
    { hint: "The room at A3 can not follow the rules with a square or a triangle at B5. So B5 is a circle.",
      set: [[25,2]] },
    // 11
    { hint: "The room at A3 can not follow the rules with a square or a circle at A6. So A6 is a triangle.",
      set: [[30,3]] },
    // 12
    { hint: "The room at D4 can not follow the rules with a triangle at D4. D4 is a square or a circle.\nThe room at D4 can not follow the rules with a triangle at C5. C5 is a square or a circle.\nThe room at D4 can not follow the rules with a triangle at D5. D5 is a square or a circle.\nThe room at D4 can not follow the rules with a square or a circle at D6. So D6 is a triangle.",
      set: [[33,3]] },
    // 13
    { hint: "The room at D4 can not follow the rules with a triangle at D4. D4 is a square or a circle.\nSuppose D4 is a circle. Then:\n(2 steps before)\nThe room at C1 can not follow the rules with a square or a circle at C1. So C1 is a triangle.\nThe room at C1 can not follow the rules with a square or a circle at D1. So D1 is a triangle.\nThe room at C1 can not follow the rules with a square or a circle at C2. So C2 is a triangle.\nThe room at C1 can not follow the rules with a square or a circle at D2. So D2 is a triangle.\nThe room at C1 can not follow the rules with a square or a circle at E2. So E2 is a triangle.\nThe room at C1 can not follow the rules with a square or a circle at E3. So E3 is a triangle.\nNow the room at A3 can not be filled by the rules.\nSo D4 is not a circle.\nSo D4 is a square.",
      set: [[21,1]] },
    // 14
    { hint: "The room at D4 can not follow the rules with a circle or a triangle at C5. So C5 is a square.",
      set: [[26,1]] },
    // 15
    { hint: "The room at D4 can not follow the rules with a circle or a triangle at D5. So D5 is a square.",
      set: [[27,1]] },
    // 16
    { hint: "The room at C1 can not follow the rules with a square or a circle at C1. So C1 is a triangle.",
      set: [[2,3]] },
    // 17
    { hint: "The room at C1 can not follow the rules with a square or a circle at D1. So D1 is a triangle.",
      set: [[3,3]] },
    // 18
    { hint: "The room at C1 can not follow the rules with a square or a circle at C2. So C2 is a triangle.",
      set: [[8,3]] },
    // 19
    { hint: "The room at C1 can not follow the rules with a square or a circle at D2. So D2 is a triangle.",
      set: [[9,3]] },
    // 20
    { hint: "The room at C1 can not follow the rules with a square or a circle at E2. So E2 is a triangle.",
      set: [[10,3]] },
    // 21
    { hint: "The room at C1 can not follow the rules with a square or a circle at E3. So E3 is a triangle.",
      set: [[16,3]] },
    // 22
    { hint: "The room at E4 can not follow the rules with a square at E4. E4 is a circle or a triangle.\nSuppose E4 is a triangle. Then:\nNow the room at C1 can not be filled by the rules.\nSo E4 is not a triangle.\nSo E4 is a circle.",
      set: [[22,2]] },
    // 23
    { hint: "The room at E5 can not follow the rules with a circle at E6. E6 is a square or a triangle.\nSuppose E6 is a triangle. Then:\nNow the room at D4 can not be filled by the rules.\nSo E6 is not a triangle.\nSo E6 is a square.",
      set: [[34,1]] },
    // 24
    { hint: "Suppose E1 is a triangle. Then:\nThe room at E1 can not follow the rules with a square or a circle at F1. So F1 is a triangle.\nThe room at E1 can not follow the rules with a square or a circle at F2. So F2 is a triangle.\nNow the room at C1 can not be filled by the rules.\nSo E1 is not a triangle.\nSuppose E1 is a circle. Then:\nThe room at E1 can not follow the rules with a square at F1. So F1 is a circle.\nThe room at E1 can not follow the rules with a square at F2. So F2 is a circle.\nThe room at F3 can not follow the rules with a square at F3. So F3 is a circle.\nThe room at F3 can not follow the rules with a circle at F4. So F4 is a triangle.\nThe room at E5 can not follow the rules with a circle at F5. F5 is a square or a triangle.\nThe room at E5 can not follow the rules with a circle at F6. F6 is a square or a triangle.\nNow the room at E4 can not be filled by the rules.\nSo E1 is not a circle.\nSo E1 is a square.",
      set: [[4,1]] },
    // 25
    { hint: "The room at E1 can not follow the rules with a circle or a triangle at F1. So F1 is a square.",
      set: [[5,1]] },
    // 26
    { hint: "The room at E1 can not follow the rules with a circle or a triangle at F2. So F2 is a square.",
      set: [[11,1]] },
    // 27
    { hint: "Suppose F3 is a circle. Then:\nNow the room at E1 can not be filled by the rules.\nSo F3 is not a circle.\nSuppose F3 is a triangle. Then:\nNow the room at E1 can not be filled by the rules.\nSo F3 is not a triangle.\nSo F3 is a square.",
      set: [[17,1]] },
    // 28
    { hint: "Suppose F4 is a square. Then:\nNow the room at E4 can not be filled by the rules.\nSo F4 is not a square.\nSuppose F4 is a triangle. Then:\nNow the room at E4 can not be filled by the rules.\nSo F4 is not a triangle.\nSo F4 is a circle.",
      set: [[23,2]] },
    // 29
    { hint: "The room at E5 can not follow the rules with a triangle at F5. F5 is a square or a circle.\nSuppose F5 is a circle. Then:\nNow the room at F3 can not be filled by the rules.\nSo F5 is not a circle.\nSo F5 is a square.",
      set: [[29,1]] },
    // 30
    { hint: "The room at E5 can not follow the rules with a circle or a triangle at F6. So F6 is a square.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
