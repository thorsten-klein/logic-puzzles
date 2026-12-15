// Tontonbeya, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6NywiZyI6IjA2MDYwNjA2MDYwMTAxMDgwODA2MDYwMTAxMDEwNDA0MDYwOTA5MDEwMTA1MDAwMDBiMDkwYTBhMDUwNTAwMGIwYjBiMGIwNTAyMDAwYjBiMDMwMzAyMDIwNzA3MDcwMzAzIiwidiI6IjAwMDAxMDAyMzExMDAwMDAwMDAwMzAyMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDMwMzAifX0',
  steps: [
    // 1
    { hint: "The room at B4 can not follow the rules with a square or a triangle at C4. So C4 is a circle.",
      set: [[23,2]] },
    // 2
    { hint: "The room at F1 can not follow the rules with a square or a circle at F1. So F1 is a triangle.",
      set: [[5,3]] },
    // 3
    { hint: "The room at F1 can not follow the rules with a square or a circle at G1. So G1 is a triangle.",
      set: [[6,3]] },
    // 4
    { hint: "The room at F1 can not follow the rules with a square or a circle at E2. So E2 is a triangle.",
      set: [[11,3]] },
    // 5
    { hint: "The room at F1 can not follow the rules with a square or a circle at F2. So F2 is a triangle.",
      set: [[12,3]] },
    // 6
    { hint: "The room at F1 can not follow the rules with a square or a circle at G2. So G2 is a triangle.",
      set: [[13,3]] },
    // 7
    { hint: "The room at F1 can not follow the rules with a square or a circle at F3. So F3 is a triangle.",
      set: [[19,3]] },
    // 8
    { hint: "The room at A4 can not follow the rules with a circle or a triangle at A4. So A4 is a square.",
      set: [[21,1]] },
    // 9
    { hint: "The room at A4 can not follow the rules with a circle or a triangle at A5. So A5 is a square.",
      set: [[28,1]] },
    // 10
    { hint: "The room at A4 can not follow the rules with a circle or a triangle at A6. So A6 is a square.",
      set: [[35,1]] },
    // 11
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at A1. So A1 is a square.",
      set: [[0,1]] },
    // 12
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at B1. So B1 is a square.",
      set: [[1,1]] },
    // 13
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at C1. So C1 is a square.",
      set: [[2,1]] },
    // 14
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at D1. So D1 is a square.",
      set: [[3,1]] },
    // 15
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at C3. So C3 is a square.",
      set: [[16,1]] },
    // 16
    { hint: "Suppose A3 is a square. Then:\nThe room at A3 can not follow the rules with a square at B3. B3 is a circle or a triangle.\nNow the room at A2 can not be filled by the rules.\nSo A3 is not a square.\nSuppose A3 is a triangle. Then:\nThe room at A3 can not follow the rules with a square at B3. So B3 is a triangle.\nNow the room at A2 can not be filled by the rules.\nSo A3 is not a triangle.\nSo A3 is a circle.",
      set: [[14,2]] },
    // 17
    { hint: "The room at A3 can not follow the rules with a circle at B3. B3 is a square or a triangle.\nSuppose B3 is a square. Then:\nNow the room at A2 can not be filled by the rules.\nSo B3 is not a square.\nSo B3 is a triangle.",
      set: [[15,3]] },
    // 18
    { hint: "Suppose D3 is a circle. Then:\nNow the room at A1 can not be filled by the rules.\nSo D3 is not a circle.\nSuppose D3 is a triangle. Then:\nNow the room at A1 can not be filled by the rules.\nSo D3 is not a triangle.\nSo D3 is a square.",
      set: [[17,1]] },
    // 19
    { hint: "The room at D3 can not follow the rules with a circle at E3. E3 is a square or a triangle.\nSuppose E3 is a triangle. Then:\n(7 steps before)\nThe room at D4 can not follow the rules with a circle at E6. So E6 is a triangle.\nThe room at B4 can not follow the rules with a square or a triangle at C5. So C5 is a circle.\nThe room at B4 can not follow the rules with a square or a triangle at C6. So C6 is a circle.\nThe room at F6 can not follow the rules with a square or a circle at F6. So F6 is a triangle.\nThe room at F6 can not follow the rules with a square or a circle at G6. So G6 is a triangle.\nThe room at F6 can not follow the rules with a square or a circle at G7. So G7 is a triangle.\nNow the room at C7 can not be filled by the rules.\nSo E3 is not a triangle.\nSo E3 is a square.",
      set: [[18,1]] },
    // 20
    { hint: "The room at D3 can not follow the rules with a circle or a triangle at E4. So E4 is a square.",
      set: [[25,1]] },
    // 21
    { hint: "Suppose D4 is a square. Then:\nThe room at B4 can not follow the rules with a square or a triangle at C5. So C5 is a circle.\nThe room at B4 can not follow the rules with a square or a triangle at C6. So C6 is a circle.\nNow the room at D3 can not be filled by the rules.\nSo D4 is not a square.\nSuppose D4 is a triangle. Then:\n(5 steps before)\nThe room at D4 can not follow the rules with a circle at G5. So G5 is a triangle.\nThe room at D4 can not follow the rules with a circle at D6. So D6 is a triangle.\nThe room at D4 can not follow the rules with a circle at E6. So E6 is a triangle.\nThe room at F6 can not follow the rules with a square or a circle at F6. So F6 is a triangle.\nThe room at F6 can not follow the rules with a square or a circle at G6. So G6 is a triangle.\nThe room at F6 can not follow the rules with a square or a circle at G7. So G7 is a triangle.\nNow the room at C7 can not be filled by the rules.\nSo D4 is not a triangle.\nSo D4 is a circle.",
      set: [[24,2]] },
    // 22
    { hint: "The room at D4 can not follow the rules with a square or a triangle at D5. So D5 is a circle.",
      set: [[31,2]] },
    // 23
    { hint: "The room at D4 can not follow the rules with a square or a triangle at E5. So E5 is a circle.",
      set: [[32,2]] },
    // 24
    { hint: "The room at D4 can not follow the rules with a square or a triangle at F5. So F5 is a circle.",
      set: [[33,2]] },
    // 25
    { hint: "The room at D4 can not follow the rules with a square or a triangle at G5. So G5 is a circle.",
      set: [[34,2]] },
    // 26
    { hint: "The room at D4 can not follow the rules with a square or a triangle at D6. So D6 is a circle.",
      set: [[38,2]] },
    // 27
    { hint: "The room at C7 can not follow the rules with a square or a circle at C7. So C7 is a triangle.",
      set: [[44,3]] },
    // 28
    { hint: "The room at C7 can not follow the rules with a square or a circle at E7. So E7 is a triangle.",
      set: [[46,3]] },
    // 29
    { hint: "The room at D4 can not follow the rules with a square or a triangle at E6. So E6 is a circle.",
      set: [[39,2]] },
    // 30
    { hint: "The room at F6 can not follow the rules with a square at F6. F6 is a circle or a triangle.\nSuppose F6 is a circle. Then:\nThe room at F6 can not follow the rules with a triangle at G6. So G6 is a circle.\nThe room at F6 can not follow the rules with a circle at G7. So G7 is a triangle.\nNow the room at D4 can not be filled by the rules.\nSo F6 is not a circle.\nSo F6 is a triangle.",
      set: [[40,3]] },
    // 31
    { hint: "The room at F6 can not follow the rules with a square at G6. G6 is a circle or a triangle.\nSuppose G6 is a circle. Then:\nThe room at F6 can not follow the rules with a triangle at G7. So G7 is a circle.\nNow the room at D4 can not be filled by the rules.\nSo G6 is not a circle.\nSo G6 is a triangle.",
      set: [[41,3]] },
    // 32
    { hint: "The room at F6 can not follow the rules with a square or a circle at G7. So G7 is a triangle.",
      set: [[48,3]] },
    // 33
    { hint: "Suppose F4 is a square. Then:\nNow the room at D3 can not be filled by the rules.\nSo F4 is not a square.\nSuppose F4 is a circle. Then:\nNow the room at D4 can not be filled by the rules.\nSo F4 is not a circle.\nSo F4 is a triangle.",
      set: [[26,3]] },
    // 34
    { hint: "The room at F4 can not follow the rules with a square at G4. G4 is a circle or a triangle.\nSuppose G4 is a circle. Then:\nNow the room at D4 can not be filled by the rules.\nSo G4 is not a circle.\nSo G4 is a triangle.",
      set: [[27,3]] },
    // 35
    { hint: "Suppose C5 is a square. Then:\nThe room at B4 can not follow the rules with a circle or a triangle at C6. So C6 is a square.\nThe room at B6 can not follow the rules with a square or a circle at B6. So B6 is a triangle.\nThe room at B6 can not follow the rules with a square or a circle at A7. So A7 is a triangle.\nThe room at B6 can not follow the rules with a square or a circle at B7. So B7 is a triangle.\nNow the room at C7 can not be filled by the rules.\nSo C5 is not a square.\nSuppose C5 is a triangle. Then:\nThe room at B4 can not follow the rules with a circle at C6. So C6 is a triangle.\nThe room at B6 can not follow the rules with a circle or a triangle at B6. So B6 is a square.\nThe room at B6 can not follow the rules with a circle or a triangle at A7. So A7 is a square.\nThe room at B6 can not follow the rules with a circle or a triangle at B7. So B7 is a square.\nNow the room at C7 can not be filled by the rules.\nSo C5 is not a triangle.\nSo C5 is a circle.",
      set: [[30,2]] },
    // 36
    { hint: "The room at B4 can not follow the rules with a square or a triangle at C6. So C6 is a circle.",
      set: [[37,2]] },
    // 37
    { hint: "Suppose B6 is a circle. Then:\nNow the room at B4 can not be filled by the rules.\nSo B6 is not a circle.\nSuppose B6 is a triangle. Then:\nThe room at B6 can not follow the rules with a square at A7. So A7 is a triangle.\nThe room at B6 can not follow the rules with a square at B7. So B7 is a triangle.\nNow the room at A4 can not be filled by the rules.\nSo B6 is not a triangle.\nSo B6 is a square.",
      set: [[36,1]] },
    // 38
    { hint: "The room at B6 can not follow the rules with a circle or a triangle at A7. So A7 is a square.",
      set: [[42,1]] },
    // 39
    { hint: "The room at B6 can not follow the rules with a circle or a triangle at B7. So B7 is a square.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
