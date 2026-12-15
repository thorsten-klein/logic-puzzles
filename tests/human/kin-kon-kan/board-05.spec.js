// Kin-Kon-Kan, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjYsImciOiIwMjAyMDIwMjA2MDYwMjAyMDAwMDA2MDYwMjAxMDEwMDA2MDYwMTAxMDEwMDA2MDYwMzAzMDMwNTA1MDYwMzAzMDQwNDA1MDUiLCJjIjoiQTEsQjEsLEMxLCwsLCxEMSwsRTEsLCxEMSwsLEExLEYyLEMxLEUxLCxCMSxGMiwifX0',
  steps: [
    // 1
    { hint: "The room at B3 can not follow the rules with a / mirror at B4. B4 is empty or a \\ mirror.\nThe room at B3 can not follow the rules with a / mirror at B3. B3 is empty or a \\ mirror.\nThe room at B3 can not follow the rules with a / mirror at A4. A4 is empty or a \\ mirror.\nSuppose B3 is a \\ mirror. Then:\n(6 steps before)\nThe room at A5 can not follow the rules with a / mirror or a \\ mirror at C5. So C5 is empty.\nThe room at A5 can not follow the rules with a / mirror at A6. So A6 is empty.\nThe room at A5 can not follow the rules with a / mirror at B6. So B6 is empty.\nThe room at C6 can not follow the rules with a \\ mirror at C6. C6 is empty or a / mirror.\nThe room at C6 can not follow the rules with a \\ mirror at D6. D6 is empty or a / mirror.\nThe room at C2 can not follow the rules with a / mirror or a \\ mirror at D3. So D3 is empty.\nNow the room at E1 can not be filled by the rules.\nSo B3 is not a \\ mirror.\nSuppose A4 is a \\ mirror. Then:\n(6 steps before)\nThe room at A5 can not follow the rules with a / mirror at A6. So A6 is empty.\nThe room at A5 can not follow the rules with a / mirror at B6. So B6 is empty.\nThe room at C6 can not follow the rules with a \\ mirror at C6. C6 is empty or a / mirror.\nThe room at C6 can not follow the rules with a \\ mirror at D6. D6 is empty or a / mirror.\nThe room at D5 can not follow the rules with a / mirror or a \\ mirror at D5. So D5 is empty.\nThe room at D5 can not follow the rules with a / mirror or a \\ mirror at E5. So E5 is empty.\nNow the room at E1 can not be filled by the rules.\nSo A4 is not a \\ mirror.\nThe room at B3 can not follow the rules with a / mirror or a \\ mirror at C3. So C3 is empty.\nThe room at B3 can not follow the rules with empty at B4. So B4 is a \\ mirror.",
      set: [[19,2]] },
    // 2
    { hint: "The room at A5 can not follow the rules with a \\ mirror at A6. A6 is empty or a / mirror.\nThe room at A5 can not follow the rules with a / mirror or a \\ mirror at B6. So B6 is empty.\nThe room at A5 can not follow the rules with empty at A5. A5 is a / mirror or a \\ mirror.\nSuppose A5 is a \\ mirror. Then:\nThe room at D5 can not follow the rules with a / mirror or a \\ mirror at D5. So D5 is empty.\nThe room at D5 can not follow the rules with a / mirror or a \\ mirror at E5. So E5 is empty.\nNow the room at E1 can not be filled by the rules.\nSo A5 is not a \\ mirror.\nSo A5 is a / mirror.",
      set: [[24,1]] },
    // 3
    { hint: "The room at C6 can not follow the rules with a \\ mirror at C6. C6 is empty or a / mirror.\nThe room at C6 can not follow the rules with a \\ mirror at D6. D6 is empty or a / mirror.\nSuppose C6 is a / mirror. Then:\nThe room at C2 can not follow the rules with a \\ mirror at C2. C2 is empty or a / mirror.\nThe room at C6 can not follow the rules with a / mirror at D6. So D6 is empty.\nNow the room at D5 can not be filled by the rules.\nSo C6 is not a / mirror.\nThe room at C6 can not follow the rules with empty at D6. So D6 is a / mirror.",
      set: [[33,1]] },
    // 4
    { hint: "(4 steps before)\nThe room at E1 can not follow the rules with a / mirror or a \\ mirror at F2. So F2 is empty.\nThe room at E1 can not follow the rules with a / mirror at E3. E3 is empty or a \\ mirror.\nThe room at E1 can not follow the rules with a / mirror or a \\ mirror at F3. So F3 is empty.\nThe room at E1 can not follow the rules with a / mirror or a \\ mirror at F5. So F5 is empty.\nSuppose E1 is a \\ mirror. Then:\n(1 steps before)\nThe room at A1 can not follow the rules with a \\ mirror at D1. So D1 is empty.\nThe room at E1 can not follow the rules with a / mirror or a \\ mirror at E2. So E2 is empty.\nThe room at E1 can not follow the rules with a \\ mirror at E3. So E3 is empty.\nThe room at C2 can not follow the rules with empty or a / mirror at C2. So C2 is a \\ mirror.\nThe room at C2 can not follow the rules with a / mirror or a \\ mirror at D2. So D2 is empty.\nThe room at C2 can not follow the rules with a / mirror or a \\ mirror at D3. So D3 is empty.\nNow the room at A1 can not be filled by the rules.\nSo E1 is not a \\ mirror.\nSuppose E3 is a \\ mirror. Then:\nNow the room at C2 can not be filled by the rules.\nSo E3 is not a \\ mirror.\nThe room at E1 can not follow the rules with empty at E2. E2 is a / mirror or a \\ mirror.\nSuppose E2 is a \\ mirror. Then:\nNow the room at C2 can not be filled by the rules.\nSo E2 is not a \\ mirror.\nSo E2 is a / mirror.",
      set: [[10,1]] },
    // 5
    { hint: "The room at C2 can not follow the rules with a / mirror at C2. C2 is empty or a \\ mirror.\nSuppose C2 is empty. Then:\nNow the room at A1 can not be filled by the rules.\nSo C2 is not empty.\nSo C2 is a \\ mirror.",
      set: [[8,2]] },
    // 6
    { hint: "The room at A1 can not follow the rules with a / mirror at A1. A1 is empty or a \\ mirror.\nThe room at A1 can not follow the rules with a / mirror at B1. B1 is empty or a \\ mirror.\nThe room at A1 can not follow the rules with a / mirror at D1. D1 is empty or a \\ mirror.\nSuppose D1 is empty. Then:\nThe room at A1 can not follow the rules with empty at C1. C1 is a / mirror or a \\ mirror.\nNow the room at D5 can not be filled by the rules.\nSo D1 is not empty.\nSo D1 is a \\ mirror.",
      set: [[3,2]] },
    // 7
    { hint: "The room at D5 can not follow the rules with empty or a \\ mirror at D5. So D5 is a / mirror.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
