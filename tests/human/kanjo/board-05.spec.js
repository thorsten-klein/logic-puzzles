// Kanjo, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjYsImciOiIuLi4uLi4uMy4uLi4uLi4uLi4uLi4uLi4yLi4uMS4uLi4uLi4iLCJmIjoiMDIwMDAwMDEyYTQyMjIzMTAxMzExMDAwMTAwOGM0MDAwMDAwIn19',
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
    { hint: "Every cell is on a loop. Only a turn down and left fits at F1.",
      set: [[4,1],[35,1]] },
    // 5
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at F2.",
      set: [[9,2]] },
    // 6
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at A4.",
      set: [[15,2]] },
    // 7
    { hint: "Every cell is on a loop. Only a line from left to right fits at E5.",
      set: [[52,2],[58,2]] },
    // 8
    { hint: "Every cell is on a loop. Only a turn up and right fits at A6.",
      set: [[25,1],[54,1]] },
    // 9
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at A5.",
      set: [[20,2]] },
    // 10
    { hint: "Every cell is on a loop. Only a line from left to right fits at E6.",
      set: [[28,1],[29,1]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn up and left fits at F6.",
      set: [[59,1]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn down and left fits at F5.",
      set: [[53,2]] },
    // 13
    { hint: "Every cell is on a loop. Only a turn up and left fits at F4.",
      set: [[19,1],[47,1]] },
    // 14
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at F3.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose D1 is a turn down and left. Then:\n(6 steps before)\nThe line between E3 and E4 can not follow the rules with a line from left to right at E4. So E4 is a turn up and right.\nThe line between D4 and E4 can not follow the rules with a line from left to right, a turn down and right, a turn up and right or a crossing at D4. D4 is a line from top to bottom, a turn down and left or a turn up and left.\nThe line between B2 and C2 can not follow the rules with a line from top to bottom or a turn up and left at B2. So B2 is a turn up and right.\nThe line between B2 and B3 can not follow the rules with a line from top to bottom or a crossing at B3. B3 is a turn down and right or a turn down and left.\nThe line between A2 and B2 can not follow the rules with a turn up and right at A2. So A2 is a line from top to bottom.\nThe line between A2 and A3 can not follow the rules with a turn down and right at A3. So A3 is a line from top to bottom.\nNow the loop through A2 can not be filled by the rules.\nSo D1 is not a turn down and left.\nSo D1 is a line from left to right.",
      set: [[3,1],[33,2]] },
    // 16
    { hint: "Every cell is on a loop. Only a line from left to right fits at E1.",
      set: [[34,2]] },
    // 17
    { hint: "Every cell is on a loop. Only a turn down and right fits at D2.",
      set: [[7,2]] },
    // 18
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at C2.",
      set: [[6,2]] },
    // 19
    { hint: "Every cell is on a loop. Only a turn down and left fits at E2.",
      set: [[40,1]] },
    // 20
    { hint: "Suppose A2 is a line from top to bottom. Then:\nThe line between A2 and B2 can not follow the rules with a turn up and left at B2. So B2 is a line from top to bottom.\nThe line between A2 and A3 can not follow the rules with a turn down and right at A3. So A3 is a line from top to bottom.\nNow the loop through A2 can not be filled by the rules.\nSo A2 is not a line from top to bottom.\nSo A2 is a turn up and right.",
      set: [[5,1],[36,2]] },
    // 21
    { hint: "Every cell is on a loop. Only a turn up and left fits at B2.",
      set: [[37,2]] },
    // 22
    { hint: "Every cell is on a loop. Only a turn down and right fits at A3.",
      set: [[10,1]] },
    // 23
    { hint: "Every cell is on a loop. Only a turn down and left fits at B3.",
      set: [[11,2]] },
    // 24
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at C3.",
      set: [[12,2]] },
    // 25
    { hint: "Suppose D3 is a turn up and right. Then:\nThe line between D3 and E3 can not follow the rules with a line from top to bottom at E3. So E3 is a turn up and left.\nThe line between D3 and D4 can not follow the rules with a line from top to bottom, a turn up and right, a turn up and left or a crossing at D4. D4 is a line from left to right, a turn down and right or a turn down and left.\nNow the loop through D3 can not be filled by the rules.\nSo D3 is not a turn up and right.\nSo D3 is a line from top to bottom.",
      set: [[13,2],[45,1]] },
    // 26
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at E3.",
      set: [[46,1]] },
    // 27
    { hint: "Every cell is on a loop. Only a turn up and right fits at E4.",
      set: [[18,2]] },
    // 28
    { hint: "Suppose B4 is a turn up and right. Then:\n(6 steps before)\nThe line between C5 and C6 can not follow the rules with a line from left to right or a turn up and left at C5. C5 is a turn down and left or a crossing.\nThe loop through C5 can not follow the rules with a turn down and left at C5. So C5 is a crossing.\nThe line between D5 and D6 can not follow the rules with a turn down and right or a crossing at D5. D5 is a line from left to right or a turn up and right.\nThe loop through D5 can not follow the rules with a line from left to right at D5. So D5 is a turn up and right.\nThe line between C4 and C5 can not follow the rules with a turn up and left at C4. So C4 is a crossing.\nThe line between D4 and D5 can not follow the rules with a turn up and left at D4. So D4 is a line from top to bottom.\nNow the line between C5 and D5 can not be filled by the rules.\nSo B4 is not a turn up and right.\nSo B4 is a line from top to bottom.",
      set: [[16,2],[49,1]] },
    // 29
    { hint: "Suppose C4 is a turn up and right. Then:\nThe line between C4 and D4 can not follow the rules with a line from top to bottom at D4. So D4 is a turn up and left.\nThe line between C4 and C5 can not follow the rules with a line from top to bottom, a turn up and right, a turn up and left or a crossing at C5. C5 is a line from left to right, a turn down and right or a turn down and left.\nNow the loop through C4 can not be filled by the rules.\nSo C4 is not a turn up and right.\nSo C4 is a line from top to bottom.",
      set: [[17,2],[50,1]] },
    // 30
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at D4.",
      set: [[51,1]] },
    // 31
    { hint: "Suppose D5 is a crossing. Then:\nThe line between C5 and D5 can not follow the rules with a line from top to bottom or a turn up and left at C5. C5 is a turn up and right or a crossing.\nThe line between D5 and D6 can not follow the rules with a line from left to right at D6. So D6 is a turn up and right.\nThe line between C6 and D6 can not follow the rules with a line from left to right or a turn up and right at C6. So C6 is a turn up and left.\nThe line between C5 and C6 can not follow the rules with a turn up and right at C5. So C5 is a crossing.\nThe line between B6 and C6 can not follow the rules with a turn up and left at B6. So B6 is a line from left to right.\nNow the loop through B6 can not be filled by the rules.\nSo D5 is not a crossing.\nSo D5 is a turn up and right.",
      set: [[22,2],[57,2]] },
    // 32
    { hint: "Every cell is on a loop. Only a line from left to right fits at D6.",
      set: [[27,1]] },
    // 33
    { hint: "Suppose B5 is a turn up and right. Then:\nThe line between B5 and C5 can not follow the rules with a line from top to bottom at C5. So C5 is a turn up and left.\nThe line between B5 and B6 can not follow the rules with a turn up and left at B6. So B6 is a line from left to right.\nNow the loop through B5 can not be filled by the rules.\nSo B5 is not a turn up and right.\nSo B5 is a line from top to bottom.",
      set: [[21,2],[55,1]] },
    // 34
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at C5.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
