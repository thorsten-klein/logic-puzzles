// Kanjo, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjYsImciOiIuLi4uLi4uLi4uLjIuLi4uLi4uLi4uLi4uLi4uMS4uLi4uLi4iLCJmIjoiMDIwMjAwMDEyMTAwMmFkNDAwMzM4Njg2MTk0MTAxMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at B1.",
      set: [[1,2]] },
    // 3
    { hint: "Every cell is on a loop. Only a turn down and right fits at C1.",
      set: [[2,1],[32,1]] },
    // 4
    { hint: "Every cell is on a loop. Only a turn down and left fits at D1.",
      set: [[3,2]] },
    // 5
    { hint: "Every cell is on a loop. Only a turn down and right fits at E1.",
      set: [[4,1],[34,1]] },
    // 6
    { hint: "Every cell is on a loop. Only a turn down and left fits at F1.",
      set: [[35,1]] },
    // 7
    { hint: "Every cell is on a loop. Only a crossing fits at C3.",
      set: [[44,1]] },
    // 8
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at A4.",
      set: [[15,2]] },
    // 9
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at B4.",
      set: [[16,2]] },
    // 10
    { hint: "Every cell is on a loop. Only a turn up and right fits at C4.",
      set: [[50,2]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn down and left fits at F4.",
      set: [[47,2]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn up and left fits at F3.",
      set: [[14,1],[41,1]] },
    // 13
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at F2.",
      set: [[9,2]] },
    // 14
    { hint: "Every cell is on a loop. Only a turn up and right fits at A6.",
      set: [[25,1],[54,1]] },
    // 15
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at A5.",
      set: [[20,2]] },
    // 16
    { hint: "Every cell is on a loop. Only a turn up and right fits at B5.",
      set: [[55,2]] },
    // 17
    { hint: "Every cell is on a loop. Only a line from left to right fits at B6.",
      set: [[26,1]] },
    // 18
    { hint: "Every cell is on a loop. Only a turn up and left fits at F6.",
      set: [[29,1],[59,1]] },
    // 19
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at F5.",
      set: [[24,2]] },
    // 20
    { hint: "Suppose C5 is a turn down and left. Then:\n(1 steps before)\nThe line between C5 and C6 can not follow the rules with a line from left to right at C6. So C6 is a turn up and left.\nThe line between C6 and D6 can not follow the rules with a line from left to right or a turn up and left at D6. So D6 is a turn up and right.\nThe line between D6 and E6 can not follow the rules with a turn up and right at E6. So E6 is a line from left to right.\nThe line between D5 and D6 can not follow the rules with a turn up and right at D5. So D5 is a line from top to bottom.\nThe line between E5 and E6 can not follow the rules with a line from top to bottom or a turn down and left at E5. So E5 is a turn up and left.\nThe line between E4 and E5 can not follow the rules with a line from left to right or a turn up and right at E4. E4 is a turn down and right or a crossing.\nNow the line between D5 and E5 can not be filled by the rules.\nSo C5 is not a turn down and left.\nSo C5 is a line from left to right.",
      set: [[22,1],[56,2]] },
    // 21
    { hint: "Every cell is on a loop. Only a line from left to right fits at C6.",
      set: [[27,1]] },
    // 22
    { hint: "Suppose D5 is a turn up and left. Then:\nThe line between D5 and E5 can not follow the rules with a turn down and left or a turn up and left at E5. So E5 is a line from top to bottom.\nThe line between D5 and D6 can not follow the rules with a turn up and left at D6. So D6 is a line from left to right.\nThe line between E5 and E6 can not follow the rules with a line from left to right at E6. So E6 is a turn up and right.\nNow the line between D6 and E6 can not be filled by the rules.\nSo D5 is not a turn up and left.\nSo D5 is a crossing.",
      set: [[23,1],[57,1]] },
    // 23
    { hint: "Every cell is on a loop. Only a turn up and left fits at D6.",
      set: [[28,2]] },
    // 24
    { hint: "Every cell is on a loop. Only a turn up and right fits at E6.",
      set: [[58,1]] },
    // 25
    { hint: "Every cell is on a loop. Only a turn down and left fits at E5.",
      set: [[52,2]] },
    // 26
    { hint: "Suppose D4 is a turn down and left. Then:\nThe line between D3 and D4 can not follow the rules with a turn down and left or a crossing at D3. D3 is a line from left to right or a turn up and left.\nThe line between D4 and E4 can not follow the rules with a line from left to right at E4. So E4 is a turn up and right.\nThe line between E3 and E4 can not follow the rules with a line from left to right or a turn up and right at E3. E3 is a turn down and right or a crossing.\nThe loop through E3 can not follow the rules with a turn down and right at E3. So E3 is a crossing.\nThe line between E2 and E3 can not follow the rules with a turn up and left at E2. So E2 is a line from top to bottom.\nNow the loop through E2 can not be filled by the rules.\nSo D4 is not a turn down and left.\nSo D4 is a crossing.",
      set: [[18,1],[45,1]] },
    // 27
    { hint: "Every cell is on a loop. Only a line from left to right fits at E4.",
      set: [[46,2]] },
    // 28
    { hint: "Suppose A2 is a turn up and right. Then:\n(4 steps before)\nThe loop through D3 can not follow the rules with a turn down and left at D3. So D3 is a crossing.\nThe line between B2 and C2 can not follow the rules with a line from top to bottom at C2. So C2 is a crossing.\nThe line between C2 and D2 can not follow the rules with a line from top to bottom or a turn up and right at D2. D2 is a turn up and left or a crossing.\nThe line between D2 and D3 can not follow the rules with a turn up and left at D2. So D2 is a crossing.\nThe loop through E2 can not follow the rules with a turn up and left at E2. So E2 is a line from top to bottom.\nThe line between D3 and E3 can not follow the rules with a turn up and right at E3. So E3 is a line from left to right.\nNow the loop through D3 can not be filled by the rules.\nSo A2 is not a turn up and right.\nSo A2 is a line from top to bottom.",
      set: [[5,2],[36,1]] },
    // 29
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at A3.",
      set: [[10,2]] },
    // 30
    { hint: "Every cell is on a loop. Only a turn down and right fits at B3.",
      set: [[37,2]] },
    // 31
    { hint: "Every cell is on a loop. Only a turn up and right fits at B2.",
      set: [[6,1]] },
    // 32
    { hint: "Every cell is on a loop. Only a crossing fits at C2.",
      set: [[7,1]] },
    // 33
    { hint: "Suppose D2 is a crossing. Then:\nThe line between D2 and E2 can not follow the rules with a line from top to bottom at E2. So E2 is a turn up and left.\nThe line between D2 and D3 can not follow the rules with a turn down and left at D3. So D3 is a crossing.\nNow the loop through D2 can not be filled by the rules.\nSo D2 is not a crossing.\nSo D2 is a turn up and left.",
      set: [[8,2],[39,2]] },
    // 34
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at E2.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
