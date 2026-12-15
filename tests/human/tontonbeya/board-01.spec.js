// Tontonbeya, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NCwiZyI6IjAyMDMwMDAwMDMwMzAzMDEwMzAzMDMwMTAzMDMwMzAxIiwidiI6IjAwMTAwMTAyMDMwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at B1. So B1 is a square.",
      set: [[1,1]] },
    // 2
    { hint: "The room at B1 can not follow the rules with a circle at A2. A2 is a square or a triangle.\nThe room at B1 can not follow the rules with a circle at C2. C2 is a square or a triangle.\nThe room at B1 can not follow the rules with a circle at A3. A3 is a square or a triangle.\nThe room at B1 can not follow the rules with a circle at C3. C3 is a square or a triangle.\nThe room at B1 can not follow the rules with a circle at A4. A4 is a square or a triangle.\nThe room at B1 can not follow the rules with a square or a circle at B4. So B4 is a triangle.",
      set: [[13,3]] },
    // 3
    { hint: "The room at B1 can not follow the rules with a circle at A2. A2 is a square or a triangle.\nSuppose A2 is a square. Then:\nThe room at A1 can not follow the rules with a circle or a triangle at A1. So A1 is a square.\nNow the room at B1 can not be filled by the rules.\nSo A2 is not a square.\nSo A2 is a triangle.",
      set: [[4,3]] },
    // 4
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at C2. So C2 is a square.",
      set: [[6,1]] },
    // 5
    { hint: "The room at B1 can not follow the rules with a square or a circle at A3. So A3 is a triangle.",
      set: [[8,3]] },
    // 6
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at C3. So C3 is a square.",
      set: [[10,1]] },
    // 7
    { hint: "The room at B1 can not follow the rules with a square or a circle at A4. So A4 is a triangle.",
      set: [[12,3]] },
    // 8
    { hint: "The room at B1 can not follow the rules with a circle or a triangle at C4. So C4 is a square.",
      set: [[14,1]] },
    // 9
    { hint: "The room at D2 can not follow the rules with a square or a triangle at D3. So D3 is a circle.",
      set: [[11,2]] },
    // 10
    { hint: "The room at D2 can not follow the rules with a square or a triangle at D4. So D4 is a circle.",
      set: [[15,2]] },
    // 11
    { hint: "The room at A1 can not follow the rules with a circle at A1. A1 is a square or a triangle.\nSuppose A1 is a square. Then:\nNow the room at B1 can not be filled by the rules.\nSo A1 is not a square.\nSo A1 is a triangle.",
      set: [[0,3]] },
    // 12
    { hint: "The room at C1 can not follow the rules with a triangle at D1. D1 is a square or a circle.\nSuppose D1 is a square. Then:\nNow the room at D2 can not be filled by the rules.\nSo D1 is not a square.\nSo D1 is a circle.",
      set: [[3,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
