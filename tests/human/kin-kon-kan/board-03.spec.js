// Kin-Kon-Kan, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjUsImciOiIwMzAyMDAwMDAwMDMwMjAwMDAwMDAyMDIwMjAwMDAwMTAyMDIwNDA0MDEwMTA0MDQwNCIsImMiOiIsLCwsLCxBMSxCMSwsLEMyLEQyLCxDMixEMiwsLEExLCxCMSJ9fQ',
  steps: [
    // 1
    { hint: "The room at A1 can not follow the rules with a / mirror at A1. A1 is empty or a \\ mirror.\nSuppose A1 is empty. Then:\n(7 steps before)\nThe room at A1 can not follow the rules with empty at A2. So A2 is a \\ mirror.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at D4 can not follow the rules with empty or a \\ mirror at C5. So C5 is a / mirror.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D5. So D5 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E5. So E5 is empty.\nNow the room at A4 can not be filled by the rules.\nSo A1 is not empty.\nSo A1 is a \\ mirror.",
      set: [[0,2]] },
    // 2
    { hint: "The room at C1 can not follow the rules with a / mirror or a \\ mirror at C1. So C1 is empty.\nThe room at C1 can not follow the rules with a / mirror or a \\ mirror at D1. So D1 is empty.\nThe room at C1 can not follow the rules with a / mirror or a \\ mirror at E1. So E1 is empty.\nThe room at C1 can not follow the rules with a / mirror at C2. C2 is empty or a \\ mirror.\nSuppose C2 is empty. Then:\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at D4 can not follow the rules with empty at C5. C5 is a / mirror or a \\ mirror.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D5. So D5 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E5. So E5 is empty.\nNow the room at C1 can not be filled by the rules.\nSo C2 is not empty.\nSo C2 is a \\ mirror.",
      set: [[7,2]] },
    // 3
    { hint: "The room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at D4 can not follow the rules with empty or a \\ mirror at C5. So C5 is a / mirror.",
      set: [[22,1]] },
    // 4
    { hint: "The room at B1 can not follow the rules with a / mirror or a \\ mirror at B1. So B1 is empty.\nThe room at B1 can not follow the rules with a / mirror at B2. B2 is empty or a \\ mirror.\nThe room at B1 can not follow the rules with a / mirror or a \\ mirror at A3. So A3 is empty.\nThe room at B1 can not follow the rules with a \\ mirror at B3. B3 is empty or a / mirror.\nSuppose B3 is empty. Then:\nThe room at B1 can not follow the rules with empty at B4. So B4 is a \\ mirror.\nNow the room at A4 can not be filled by the rules.\nSo B3 is not empty.\nSo B3 is a / mirror.",
      set: [[11,1]] },
    // 5
    { hint: "The room at A4 can not follow the rules with a / mirror or a \\ mirror at B5. So B5 is empty.\nThe room at A4 can not follow the rules with empty or a \\ mirror at A4. So A4 is a / mirror.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
