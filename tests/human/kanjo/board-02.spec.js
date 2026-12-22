// Kanjo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kanjo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2Fuam8iLCJkIjp7Im4iOjUsImciOiIuLjIuLi4xLi4uLi4uLi4uLi4uLi4uLi4uIiwiZiI6IjAyMDAwMDEwODQwODQwMDAwMjAwMDg1MDAifX0',
  steps: [
    // 1
    { hint: "Every cell is on a loop. Only a turn down and right fits at A1.",
      set: [[0,1],[20,1]] },
    // 2
    { hint: "Every cell is on a loop. Only a turn down and left fits at B1.",
      set: [[1,2]] },
    // 3
    { hint: "Every cell is on a loop. Only a turn down and right fits at C1.",
      set: [[2,1],[22,1]] },
    // 4
    { hint: "Every cell is on a loop. Only a turn down and left fits at E1.",
      set: [[3,1],[24,1]] },
    // 5
    { hint: "Every cell is on a loop. Only a line from left to right fits at D1.",
      set: [[23,2]] },
    // 6
    { hint: "Every cell is on a loop. Only a turn up and left fits at E2.",
      set: [[29,2]] },
    // 7
    { hint: "Every cell is on a loop. Only a turn down and left fits at E3.",
      set: [[11,1],[34,1]] },
    // 8
    { hint: "Every cell is on a loop. Only a turn up and right fits at A5.",
      set: [[16,1],[35,1]] },
    // 9
    { hint: "Every cell is on a loop. Only a line from left to right fits at B5.",
      set: [[36,2]] },
    // 10
    { hint: "Every cell is on a loop. Only a turn up and left fits at C5.",
      set: [[18,2]] },
    // 11
    { hint: "Every cell is on a loop. Only a turn up and right fits at D5.",
      set: [[19,1],[38,1]] },
    // 12
    { hint: "Every cell is on a loop. Only a turn up and left fits at E5.",
      set: [[39,1]] },
    // 13
    { hint: "Every cell is on a loop. Only a line from top to bottom fits at E4.",
      set: [[15,2]] },
    // 14
    { hint: "Suppose A2 is a turn up and right. Then:\n(1 steps before)\nThe line between A2 and A3 can not follow the rules with a line from top to bottom or a turn up and right at A3. So A3 is a turn down and right.\nThe line between B2 and C2 can not follow the rules with a turn up and left or a crossing at C2. C2 is a line from top to bottom or a turn up and right.\nThe line between B2 and B3 can not follow the rules with a turn up and right or a crossing at B3. B3 is a line from left to right or a turn down and right.\nThe line between A3 and B3 can not follow the rules with a turn down and right at B3. So B3 is a line from left to right.\nThe line between A3 and A4 can not follow the rules with a turn down and right at A4. So A4 is a line from top to bottom.\nThe line between B3 and B4 can not follow the rules with a turn up and right or a turn up and left at B4. So B4 is a line from left to right.\nNow the line between A4 and B4 can not be filled by the rules.\nSo A2 is not a turn up and right.\nSo A2 is a line from top to bottom.",
      set: [[4,2],[25,1]] },
    // 15
    { hint: "Suppose B2 is a turn up and right. Then:\nThe line between B2 and C2 can not follow the rules with a line from top to bottom or a turn up and right at C2. C2 is a turn up and left or a crossing.\nThe line between B2 and B3 can not follow the rules with a turn up and right or a crossing at B3. B3 is a line from left to right or a turn down and right.\nThe loop through C2 can not follow the rules with a turn up and left at C2. So C2 is a crossing.\nThe loop through D2 can not follow the rules with a line from left to right at D2. So D2 is a turn down and right.\nNow the line between C2 and D2 can not be filled by the rules.\nSo B2 is not a turn up and right.\nSo B2 is a line from top to bottom.",
      set: [[5,2],[26,1]] },
    // 16
    { hint: "Suppose A3 is a line from top to bottom. Then:\nThe line between A3 and B3 can not follow the rules with a crossing at B3. So B3 is a turn up and right.\nThe line between A3 and A4 can not follow the rules with a turn down and right at A4. So A4 is a line from top to bottom.\nThe line between B3 and B4 can not follow the rules with a turn up and right or a turn up and left at B4. So B4 is a line from left to right.\nNow the line between A4 and B4 can not be filled by the rules.\nSo A3 is not a line from top to bottom.\nSo A3 is a turn up and right.",
      set: [[8,1],[30,2]] },
    // 17
    { hint: "Every cell is on a loop. Only a crossing fits at B3.",
      set: [[31,1]] },
    // 18
    { hint: "Every cell is on a loop. Only a turn down and right fits at A4.",
      set: [[12,1]] },
    // 19
    { hint: "Every cell is on a loop. Only a turn up and left fits at B4.",
      set: [[13,2]] },
    // 20
    { hint: "Suppose C2 is a line from top to bottom. Then:\nThe line between C2 and D2 can not follow the rules with a line from left to right at D2. So D2 is a turn down and right.\nThe line between C2 and C3 can not follow the rules with a line from left to right or a turn down and left at C3. C3 is a turn up and left or a crossing.\nThe line between D2 and D3 can not follow the rules with a line from left to right or a turn down and right at D3. D3 is a turn up and right or a crossing.\nThe loop through C3 can not follow the rules with a turn up and left at C3. So C3 is a crossing.\nThe loop through C4 can not follow the rules with a line from top to bottom at C4. So C4 is a turn down and right.\nThe line between C3 and D3 can not follow the rules with a turn up and right at D3. So D3 is a crossing.\nNow the line between C3 and C4 can not be filled by the rules.\nSo C2 is not a line from top to bottom.\nSo C2 is a turn up and right.",
      set: [[6,1],[27,2]] },
    // 21
    { hint: "Every cell is on a loop. Only a line from left to right fits at D2.",
      set: [[28,2]] },
    // 22
    { hint: "Suppose C3 is a turn down and left. Then:\nThe line between C3 and D3 can not follow the rules with a line from left to right at D3. So D3 is a turn down and right.\nThe line between C3 and C4 can not follow the rules with a turn down and right at C4. So C4 is a line from top to bottom.\nThe line between D3 and D4 can not follow the rules with a turn down and left at D4. So D4 is a line from top to bottom.\nNow the loop through D3 can not be filled by the rules.\nSo C3 is not a turn down and left.\nSo C3 is a line from left to right.",
      set: [[10,1],[32,2]] },
    // 23
    { hint: "Every cell is on a loop. Only a line from left to right fits at D3.",
      set: [[33,2]] },
    // 24
    { hint: "Every cell is on a loop. Only a turn down and right fits at C4.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
