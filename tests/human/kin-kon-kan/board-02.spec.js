// Kin-Kon-Kan, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjUsImciOiIwMjAyMDIwNDA0MDIwMjAyMDQwMzAxMDAwMDAwMDMwMTAwMDAwMDAzMDEwMTAwMDAwMyIsImMiOiIsQTEsLCwsQjEsLEMxLCwsLEExLCwsLEQyLEQyLCxDMSxCMSJ9fQ',
  steps: [
    // 1
    { hint: "The room at A3 can not follow the rules with a \\ mirror at A3. A3 is empty or a / mirror.\nThe room at A3 can not follow the rules with a \\ mirror at A4. A4 is empty or a / mirror.\nThe room at A3 can not follow the rules with a \\ mirror at A5. A5 is empty or a / mirror.\nSuppose A5 is empty. Then:\n(8 steps before)\nThe room at B3 can not follow the rules with a / mirror or a \\ mirror at B4. So B4 is empty.\nThe room at B3 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at B3 can not follow the rules with a / mirror or a \\ mirror at D5. So D5 is empty.\nThe room at A3 can not follow the rules with a / mirror at B5. So B5 is a \\ mirror.\nThe room at B3 can not follow the rules with empty at C4. So C4 is a / mirror.\nThe room at B3 can not follow the rules with a / mirror or a \\ mirror at C5. So C5 is empty.\nNow the room at E2 can not be filled by the rules.\nSo A5 is not empty.\nSo A5 is a / mirror.",
      set: [[20,1]] },
    // 2
    { hint: "The room at D1 can not follow the rules with a \\ mirror at D1. D1 is empty or a / mirror.\nThe room at D1 can not follow the rules with a \\ mirror at E1. E1 is empty or a / mirror.\nSuppose E1 is empty. Then:\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A1. So A1 is empty.\nThe room at A1 can not follow the rules with empty or a \\ mirror at C1. So C1 is a / mirror.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A2. So A2 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at B2. So B2 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at C2. So C2 is empty.\nThe room at D1 can not follow the rules with empty at D2. D2 is a / mirror or a \\ mirror.\nNow the room at B3 can not be filled by the rules.\nSo E1 is not empty.\nSo E1 is a / mirror.",
      set: [[4,1]] },
    // 3
    { hint: "The room at B3 can not follow the rules with a \\ mirror at C3. C3 is empty or a / mirror.\nThe room at B3 can not follow the rules with a \\ mirror at C4. C4 is empty or a / mirror.\nSuppose C4 is empty. Then:\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A1. So A1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at C1. So C1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A2. So A2 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at B2. So B2 is empty.\nThe room at A1 can not follow the rules with empty or a \\ mirror at C2. So C2 is a / mirror.\nNow the room at E2 can not be filled by the rules.\nSo C4 is not empty.\nSo C4 is a / mirror.",
      set: [[17,1]] },
    // 4
    { hint: "The room at A1 can not follow the rules with a / mirror or a \\ mirror at A1. So A1 is empty.\nThe room at A1 can not follow the rules with a / mirror at B1. B1 is empty or a \\ mirror.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at C1. So C1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A2. So A2 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at C2. So C2 is empty.\nThe room at A1 can not follow the rules with a \\ mirror at B1. So B1 is empty.\nThe room at A1 can not follow the rules with empty at B2. B2 is a / mirror or a \\ mirror.\nSuppose B2 is a \\ mirror. Then:\nNow the room at E2 can not be filled by the rules.\nSo B2 is not a \\ mirror.\nSo B2 is a / mirror.",
      set: [[6,1]] },
    // 5
    { hint: "The room at E2 can not follow the rules with empty at E2. E2 is a / mirror or a \\ mirror.\nThe room at E2 can not follow the rules with a / mirror or a \\ mirror at E3. So E3 is empty.\nThe room at E2 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at E2 can not follow the rules with a / mirror or a \\ mirror at E5. So E5 is empty.\nThe room at E2 can not follow the rules with a / mirror at E2. So E2 is a \\ mirror.",
      set: [[9,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
