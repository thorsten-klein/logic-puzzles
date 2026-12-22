// Round Trip, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('round-trip', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm91bmQtdHJpcCIsImQiOnsibiI6NiwiYyI6Ii42LjIzLjMuLi4zLi4yMy4uLjIuLjA1LiJ9fQ',
  steps: [
    // 1
    { hint: "The line between C2 and D2 can not follow the rules with a turn down and right at D2. So D2 is a line from left to right.",
      set: [[7,1],[8,1],[33,2],[39,2]] },
    // 2
    { hint: "The line between E2 and E3 can not follow the rules with a line from left to right at E2. So E2 is a crossing.",
      set: [[9,1],[34,1],[40,1]] },
    // 3
    { hint: "Suppose D1 is empty. Then:\nThe line between C1 and D1 can not follow the rules with a line from left to right or a turn down and right at C1. C1 is empty or a turn down and left.\nThe line between D1 and E1 can not follow the rules with a turn down and left at E1. So E1 is a turn down and right.\nThe line between E1 and F1 can not follow the rules with empty at F1. So F1 is a turn down and left.\nThe line between F1 and F2 can not follow the rules with a turn down and left at F2. So F2 is a turn up and left.\nThe line between F2 and F3 can not follow the rules with a line from top to bottom or a turn up and left at F3. F3 is empty or a turn down and left.\nNow the clues of row 1 can not be filled by the rules.\nSo D1 is not empty.\nSo D1 is a line from left to right.",
      set: [[2,1],[3,1]] },
    // 4
    { hint: "Only a turn down and left fits at E1.",
      set: [[4,2]] },
    // 5
    { hint: "Only empty fits at F1.",
      set: [[35,2]] },
    // 6
    { hint: "Only a turn down and left fits at F2.",
      set: [[41,1]] },
    // 7
    { hint: "The clues of row 1 can not follow the rules with a line from left to right at C1. So C1 is a turn down and right.",
      set: [[1,2],[32,1]] },
    // 8
    { hint: "The clues of column C can not follow the rules with a turn up and right at C2. So C2 is a crossing.",
      set: [[6,1],[38,1]] },
    // 9
    { hint: "Suppose A1 is a turn down and right. Then:\nThe line between A1 and B1 can not follow the rules with empty at B1. So B1 is a turn down and left.\nThe line between A1 and A2 can not follow the rules with a turn down and right at A2. So A2 is a turn up and right.\nThe line between B1 and B2 can not follow the rules with a line from left to right at B2. So B2 is a crossing.\nThe line between A2 and A3 can not follow the rules with a line from top to bottom or a turn up and right at A3. A3 is empty or a turn down and right.\nThe line between B2 and B3 can not follow the rules with empty, a line from left to right, a turn down and right or a turn down and left at B3. B3 is a line from top to bottom, a turn up and right, a turn up and left or a crossing.\nNow the clues of column B can not be filled by the rules.\nSo A1 is not a turn down and right.\nSo A1 is empty.",
      set: [[0,2],[30,2]] },
    // 10
    { hint: "Only empty fits at B1.",
      set: [[31,2]] },
    // 11
    { hint: "The clues of row 2 can not follow the rules with empty at A2. So A2 is a turn down and right.",
      set: [[5,1],[36,1]] },
    // 12
    { hint: "Only a line from left to right fits at B2.",
      set: [[37,2]] },
    // 13
    { hint: "Suppose A3 is a line from top to bottom. Then:\n(11 steps before)\nThe line between B4 and C4 can not follow the rules with a line from left to right or a turn down and left at C4. C4 is empty or a turn down and right.\nThe line between A5 and B5 can not follow the rules with a turn down and right or a turn up and right at B5. B5 is a line from left to right or a crossing.\nThe line between B5 and C5 can not follow the rules with empty or a line from top to bottom at C5. C5 is a turn down and left or a turn up and left.\nThe line between C5 and D5 can not follow the rules with a line from left to right at D5. So D5 is empty.\nThe line between D5 and E5 can not follow the rules with a turn up and left at E5. So E5 is a turn up and right.\nThe line between E5 and F5 can not follow the rules with empty or a line from top to bottom at F5. F5 is a turn down and left or a turn up and left.\nNow the clues of row 5 can not be filled by the rules.\nSo A3 is not a line from top to bottom.\nSo A3 is a turn up and right.",
      set: [[10,1],[42,2]] },
    // 14
    { hint: "Suppose A4 is a turn down and right. Then:\n(8 steps before)\nThe clues of row 5 can not follow the rules with a line from left to right, a turn down and right, a turn up and right or a crossing at C5. C5 is empty, a line from top to bottom, a turn down and left or a turn up and left.\nThe line between A5 and B5 can not follow the rules with a turn down and right or a turn up and right at B5. B5 is a line from left to right or a crossing.\nThe line between B5 and C5 can not follow the rules with empty or a line from top to bottom at C5. C5 is a turn down and left or a turn up and left.\nThe line between C5 and D5 can not follow the rules with a line from left to right at D5. So D5 is empty.\nThe line between D5 and E5 can not follow the rules with a turn up and left at E5. So E5 is a turn up and right.\nThe line between E5 and F5 can not follow the rules with empty or a line from top to bottom at F5. F5 is a turn down and left or a turn up and left.\nNow the clues of row 5 can not be filled by the rules.\nSo A4 is not a turn down and right.\nSo A4 is empty.",
      set: [[15,2],[48,2]] },
    // 15
    { hint: "Suppose D4 is a line from left to right. Then:\nThe line between C4 and D4 can not follow the rules with empty or a turn down and left at C4. C4 is a line from left to right or a turn down and right.\nThe line between D4 and E4 can not follow the rules with a line from top to bottom at E4. So E4 is a crossing.\nThe line between E4 and F4 can not follow the rules with empty or a line from top to bottom at F4. F4 is a turn down and left or a turn up and left.\nNow the clues of row 4 can not be filled by the rules.\nSo D4 is not a line from left to right.\nSo D4 is empty.",
      set: [[17,2],[18,2],[45,2],[51,2]] },
    // 16
    { hint: "The line between E4 and E5 can not follow the rules with a turn up and right at E4. So E4 is a line from top to bottom.",
      set: [[19,2],[46,1],[52,1]] },
    // 17
    { hint: "The line between B4 and C4 can not follow the rules with empty at C4. So C4 is a turn down and left.",
      set: [[16,1],[44,2],[50,1]] },
    // 18
    { hint: "Suppose A5 is a turn down and right. Then:\n(4 steps before)\nThe clues of row 5 can not follow the rules with a turn up and right or a crossing at C5. C5 is a line from top to bottom or a turn up and left.\nThe line between B5 and C5 can not follow the rules with a line from top to bottom at C5. So C5 is a turn up and left.\nThe line between C5 and D5 can not follow the rules with a line from left to right at D5. So D5 is empty.\nThe line between C5 and C6 can not follow the rules with a turn up and right or a turn up and left at C6. C6 is empty or a line from left to right.\nThe line between D5 and E5 can not follow the rules with a turn up and left at E5. So E5 is a turn up and right.\nThe line between E5 and F5 can not follow the rules with empty or a line from top to bottom at F5. F5 is a turn down and left or a turn up and left.\nNow the clues of row 5 can not be filled by the rules.\nSo A5 is not a turn down and right.\nSo A5 is empty.",
      set: [[20,2],[54,2]] },
    // 19
    { hint: "Only empty fits at A6.",
      set: [[25,2]] },
    // 20
    { hint: "Suppose B3 is a line from left to right. Then:\n(9 steps before)\nThe clues of row 5 can not follow the rules with a turn up and left at C5. C5 is a turn up and right or a crossing.\nThe clues of row 5 can not follow the rules with a line from left to right at D5. So D5 is empty.\nThe clues of row 5 can not follow the rules with a turn up and right at E5. So E5 is a turn up and left.\nThe clues of row 5 can not follow the rules with a line from top to bottom at F5. So F5 is a turn up and left.\nThe line between B5 and C5 can not follow the rules with a turn up and right at C5. So C5 is a crossing.\nThe line between B5 and B6 can not follow the rules with a turn up and right at B6. So B6 is empty.\nNow the line between C5 and D5 can not be filled by the rules.\nSo B3 is not a line from left to right.\nSo B3 is a turn down and left.",
      set: [[11,2],[43,1]] },
    // 21
    { hint: "Only a turn up and right fits at C3.",
      set: [[12,1]] },
    // 22
    { hint: "Only a line from left to right fits at D3.",
      set: [[13,1]] },
    // 23
    { hint: "Only a crossing fits at E3.",
      set: [[14,1]] },
    // 24
    { hint: "Only a turn up and left fits at F3.",
      set: [[47,2]] },
    // 25
    { hint: "Only a turn up and right fits at B4.",
      set: [[49,2]] },
    // 26
    { hint: "Only empty fits at F4.",
      set: [[53,2]] },
    // 27
    { hint: "Suppose B5 is a turn down and right. Then:\n(1 steps before)\nThe line between B5 and B6 can not follow the rules with empty at B6. So B6 is a turn up and right.\nThe line between B6 and C6 can not follow the rules with empty or a turn up and right at C6. C6 is a line from left to right or a turn up and left.\nThe clues of row 5 can not follow the rules with a turn up and left at C5. So C5 is a crossing.\nThe clues of row 5 can not follow the rules with a line from left to right at D5. So D5 is empty.\nThe clues of row 5 can not follow the rules with a turn up and right at E5. So E5 is a turn up and left.\nThe clues of row 5 can not follow the rules with empty at F5. So F5 is a turn down and left.\nNow the line between C5 and D5 can not be filled by the rules.\nSo B5 is not a turn down and right.\nSo B5 is empty.",
      set: [[21,2],[55,2]] },
    // 28
    { hint: "Only empty fits at B6.",
      set: [[26,2]] },
    // 29
    { hint: "The line between D5 and D6 can not follow the rules with a turn down and right at D5. So D5 is a line from left to right.",
      set: [[22,1],[23,1],[57,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
