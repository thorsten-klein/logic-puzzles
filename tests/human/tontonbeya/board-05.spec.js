// Tontonbeya, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tontonbeya', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidG9udG9uYmV5YSIsImQiOnsibiI6OCwiZyI6IjA2MDYwODA4MDgwODA4MGQwNjA2MDkwOTA5MGQwZDBkMDYwNjA5MDkwOTA5MGIwZDA2MDYwNjAwMGIwYjBiMGIwNjBmMGYwMTAzMDMwYjBiMGMwNzA3MDcwNzAzMGUwYjBhMDQwNzA3MGUwZTBlMGUwMjAyMDUwNTA1MGUwZTBlIiwidiI6IjIwMDAwMDAwMDEwMDEwMzAwMDAwMDAwMDAwMDAwMDAwMDAyMTAwMjIwMDAzMDAwMDMwMDAzMDAwMDAwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at B1. So B1 is a square.",
      set: [[1,1]] },
    // 2
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A2. So A2 is a circle.",
      set: [[8,2]] },
    // 3
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A3. So A3 is a circle.",
      set: [[16,2]] },
    // 4
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at B3. So B3 is a square.",
      set: [[17,1]] },
    // 5
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A4. So A4 is a circle.",
      set: [[24,2]] },
    // 6
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at B4. So B4 is a square.",
      set: [[25,1]] },
    // 7
    { hint: "The room at A1 can not follow the rules with a circle or a triangle at C4. So C4 is a square.",
      set: [[26,1]] },
    // 8
    { hint: "The room at A1 can not follow the rules with a square or a triangle at A5. So A5 is a circle.",
      set: [[32,2]] },
    // 9
    { hint: "The room at B6 can not follow the rules with a square or a circle at E6. So E6 is a triangle.",
      set: [[44,3]] },
    // 10
    { hint: "The room at C2 can not follow the rules with a circle or a triangle at C2. So C2 is a square.",
      set: [[10,1]] },
    // 11
    { hint: "The room at C2 can not follow the rules with a circle or a triangle at D2. So D2 is a square.",
      set: [[11,1]] },
    // 12
    { hint: "The room at C2 can not follow the rules with a circle or a triangle at C3. So C3 is a square.",
      set: [[18,1]] },
    // 13
    { hint: "The room at C2 can not follow the rules with a circle or a triangle at D3. So D3 is a square.",
      set: [[19,1]] },
    // 14
    { hint: "The room at C2 can not follow the rules with a circle or a triangle at E3. So E3 is a square.",
      set: [[20,1]] },
    // 15
    { hint: "The room at C2 can not follow the rules with a circle or a triangle at F3. So F3 is a square.",
      set: [[21,1]] },
    // 16
    { hint: "The room at G3 can not follow the rules with a square or a triangle at H4. So H4 is a circle.",
      set: [[31,2]] },
    // 17
    { hint: "The room at G3 can not follow the rules with a square or a triangle at H6. So H6 is a circle.",
      set: [[47,2]] },
    // 18
    { hint: "The room at H1 can not follow the rules with a square or a circle at H1. So H1 is a triangle.",
      set: [[7,3]] },
    // 19
    { hint: "The room at H1 can not follow the rules with a square or a circle at F2. So F2 is a triangle.",
      set: [[13,3]] },
    // 20
    { hint: "The room at C1 can not follow the rules with a square or a circle at C1. So C1 is a triangle.",
      set: [[2,3]] },
    // 21
    { hint: "The room at C1 can not follow the rules with a square or a circle at D1. So D1 is a triangle.",
      set: [[3,3]] },
    // 22
    { hint: "The room at C1 can not follow the rules with a square or a circle at E1. So E1 is a triangle.",
      set: [[4,3]] },
    // 23
    { hint: "The room at C1 can not follow the rules with a square or a circle at F1. So F1 is a triangle.",
      set: [[5,3]] },
    // 24
    { hint: "The room at C1 can not follow the rules with a square or a circle at G1. So G1 is a triangle.",
      set: [[6,3]] },
    // 25
    { hint: "The room at H1 can not follow the rules with a square or a circle at H2. So H2 is a triangle.",
      set: [[15,3]] },
    // 26
    { hint: "The room at H1 can not follow the rules with a square or a circle at H3. So H3 is a triangle.",
      set: [[23,3]] },
    // 27
    { hint: "The room at G6 can not follow the rules with a square or a circle at G6. So G6 is a triangle.",
      set: [[46,3]] },
    // 28
    { hint: "The room at G6 can not follow the rules with a square or a circle at F7. So F7 is a triangle.",
      set: [[53,3]] },
    // 29
    { hint: "The room at G6 can not follow the rules with a square or a circle at G7. So G7 is a triangle.",
      set: [[54,3]] },
    // 30
    { hint: "The room at G6 can not follow the rules with a circle or a triangle at H7. So H7 is a square.",
      set: [[55,1]] },
    // 31
    { hint: "The room at G6 can not follow the rules with a circle or a triangle at G8. So G8 is a square.",
      set: [[62,1]] },
    // 32
    { hint: "The room at G6 can not follow the rules with a circle or a triangle at H8. So H8 is a square.",
      set: [[63,1]] },
    // 33
    { hint: "Suppose G3 is a square. Then:\nNow the room at C2 can not be filled by the rules.\nSo G3 is not a square.\nSuppose G3 is a triangle. Then:\nThe room at G3 can not follow the rules with a circle at E4. So E4 is a triangle.\nThe room at G3 can not follow the rules with a circle at F4. So F4 is a triangle.\nThe room at G3 can not follow the rules with a circle at G4. So G4 is a triangle.\nNow the room at H1 can not be filled by the rules.\nSo G3 is not a triangle.\nSo G3 is a circle.",
      set: [[22,2]] },
    // 34
    { hint: "The room at G3 can not follow the rules with a square or a triangle at E4. So E4 is a circle.",
      set: [[28,2]] },
    // 35
    { hint: "The room at D4 can not follow the rules with a square or a triangle at D4. So D4 is a circle.",
      set: [[27,2]] },
    // 36
    { hint: "The room at G3 can not follow the rules with a square or a triangle at F4. So F4 is a circle.",
      set: [[29,2]] },
    // 37
    { hint: "The room at G3 can not follow the rules with a square or a triangle at G4. So G4 is a circle.",
      set: [[30,2]] },
    // 38
    { hint: "The room at E5 can not follow the rules with a triangle at E5. E5 is a square or a circle.\nSuppose E5 is a circle. Then:\nNow the room at D5 can not be filled by the rules.\nSo E5 is not a circle.\nSo E5 is a square.",
      set: [[36,1]] },
    // 39
    { hint: "The room at E5 can not follow the rules with a circle or a triangle at F5. So F5 is a square.",
      set: [[37,1]] },
    // 40
    { hint: "The room at E5 can not follow the rules with a circle or a triangle at F6. So F6 is a square.",
      set: [[45,1]] },
    // 41
    { hint: "Suppose B5 is a square. Then:\nNow the room at A1 can not be filled by the rules.\nSo B5 is not a square.\nSuppose B5 is a triangle. Then:\nThe room at B6 can not follow the rules with a triangle at B6. So B6 is a square.\nThe room at B6 can not follow the rules with a triangle at C6. So C6 is a square.\nThe room at B6 can not follow the rules with a triangle at C7. C7 is a square or a circle.\nNow the room at B5 can not be filled by the rules.\nSo B5 is not a triangle.\nSo B5 is a circle.",
      set: [[33,2]] },
    // 42
    { hint: "Suppose B6 is a circle. Then:\nThe room at B6 can not follow the rules with a square or a triangle at C6. So C6 is a circle.\nThe room at B6 can not follow the rules with a triangle at C7. C7 is a square or a circle.\nThe room at B6 can not follow the rules with a circle at D7. D7 is a square or a triangle.\nThe room at A6 can not follow the rules with a square at A6. So A6 is a triangle.\nNow the room at B5 can not be filled by the rules.\nSo B6 is not a circle.\nSuppose B6 is a triangle. Then:\nThe room at B7 can not follow the rules with a triangle at B7. B7 is a square or a circle.\nThe room at B6 can not follow the rules with a square at C6. So C6 is a triangle.\nThe room at B6 can not follow the rules with a square or a circle at C7. So C7 is a triangle.\nThe room at B6 can not follow the rules with a circle at D7. So D7 is a triangle.\nNow the room at A6 can not be filled by the rules.\nSo B6 is not a triangle.\nSo B6 is a square.",
      set: [[41,1]] },
    // 43
    { hint: "The room at B6 can not follow the rules with a circle or a triangle at C6. So C6 is a square.",
      set: [[42,1]] },
    // 44
    { hint: "The room at B6 can not follow the rules with a triangle at C7. C7 is a square or a circle.\nSuppose C7 is a square. Then:\nThe room at B6 can not follow the rules with a circle at D7. So D7 is a triangle.\nThe room at C8 can not follow the rules with a square or a triangle at C8. So C8 is a circle.\nThe room at C8 can not follow the rules with a square at D8. So D8 is a circle.\nThe room at C8 can not follow the rules with a square or a triangle at E8. So E8 is a circle.\nNow the room at G6 can not be filled by the rules.\nSo C7 is not a square.\nSo C7 is a circle.",
      set: [[50,2]] },
    // 45
    { hint: "The room at B6 can not follow the rules with a square or a triangle at D7. So D7 is a circle.",
      set: [[51,2]] },
    // 46
    { hint: "Suppose C8 is a circle. Then:\nThe room at C8 can not follow the rules with a square or a triangle at D8. So D8 is a circle.\nThe room at C8 can not follow the rules with a square or a triangle at E8. So E8 is a circle.\nNow the room at G6 can not be filled by the rules.\nSo C8 is not a circle.\nThe room at C8 can not follow the rules with a circle at E8. E8 is a square or a triangle.\nSuppose E8 is a triangle. Then:\nThe room at C8 can not follow the rules with a square at D8. D8 is a circle or a triangle.\nNow the room at G6 can not be filled by the rules.\nSo E8 is not a triangle.\nSo E8 is a square.",
      set: [[60,1]] },
    // 47
    { hint: "The room at C8 can not follow the rules with a circle at C8. C8 is a square or a triangle.\nSuppose C8 is a triangle. Then:\nThe room at A8 can not follow the rules with a triangle at B8. So B8 is a circle.\nThe room at B7 can not follow the rules with a circle at B7. B7 is a square or a triangle.\nNow the room at C8 can not be filled by the rules.\nSo C8 is not a triangle.\nSo C8 is a square.",
      set: [[58,1]] },
    // 48
    { hint: "The room at C8 can not follow the rules with a circle or a triangle at D8. So D8 is a square.",
      set: [[59,1]] },
    // 49
    { hint: "Suppose B7 is a square. Then:\nThe room at A8 can not follow the rules with a square or a circle at A8. So A8 is a triangle.\nThe room at A8 can not follow the rules with a square or a circle at B8. So B8 is a triangle.\nNow the room at B6 can not be filled by the rules.\nSo B7 is not a square.\nSuppose B7 is a triangle. Then:\nThe room at A8 can not follow the rules with a circle at A8. A8 is a square or a triangle.\nThe room at A8 can not follow the rules with a circle or a triangle at B8. So B8 is a square.\nNow the room at C8 can not be filled by the rules.\nSo B7 is not a triangle.\nSo B7 is a circle.",
      set: [[49,2]] },
    // 50
    { hint: "Suppose A6 is a circle. Then:\nNow the room at A1 can not be filled by the rules.\nSo A6 is not a circle.\nSuppose A6 is a triangle. Then:\nNow the room at B6 can not be filled by the rules.\nSo A6 is not a triangle.\nSo A6 is a square.",
      set: [[40,1]] },
    // 51
    { hint: "Suppose A8 is a square. Then:\nThe room at A8 can not follow the rules with a circle or a triangle at B8. So B8 is a square.\nNow the room at C8 can not be filled by the rules.\nSo A8 is not a square.\nSuppose A8 is a circle. Then:\nThe room at A8 can not follow the rules with a square or a triangle at B8. So B8 is a circle.\nNow the room at B7 can not be filled by the rules.\nSo A8 is not a circle.\nSo A8 is a triangle.",
      set: [[56,3]] },
    // 52
    { hint: "Suppose B8 is a square. Then:\nNow the room at C8 can not be filled by the rules.\nSo B8 is not a square.\nSuppose B8 is a circle. Then:\nNow the room at B7 can not be filled by the rules.\nSo B8 is not a circle.\nSo B8 is a triangle.",
      set: [[57,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
