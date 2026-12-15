// Kin-Kon-Kan, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kin-kon-kan', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2luLWtvbi1rYW4iLCJkIjp7Im4iOjYsImciOiIwNDA0MDQwNDA1MDUwNDA0MDAwMDAyMDIwNDAwMDAwMDAwMDIwNjA2MDAwMzAzMDIwNjA2MDEwMzAzMDMwNjAxMDEwMzAzMDMiLCJjIjoiLCxBMSwsLCwsQjIsQzEsLEIyLEQxLCwsRDEsRTQsRTQsLEYyLEExLCxGMixDMSwifX0',
  steps: [
    // 1
    { hint: "The room at E1 can not follow the rules with a \\ mirror at E1. E1 is empty or a / mirror.\nSuppose E1 is empty. Then:\n(3 steps before)\nThe room at E2 can not follow the rules with a \\ mirror at F3. So F3 is empty.\nThe room at E2 can not follow the rules with empty at F4. So F4 is a \\ mirror.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at C2 can not follow the rules with a \\ mirror at C3. C3 is empty or a / mirror.\nThe room at C2 can not follow the rules with a / mirror or a \\ mirror at C4. So C4 is empty.\nNow the room at A4 can not be filled by the rules.\nSo E1 is not empty.\nSo E1 is a / mirror.",
      set: [[4,1]] },
    // 2
    { hint: "The room at E2 can not follow the rules with a \\ mirror at E2. E2 is empty or a / mirror.\nSuppose E2 is a / mirror. Then:\n(5 steps before)\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D5. So D5 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E5. So E5 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D6. So D6 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E6. So E6 is empty.\nNow the room at A1 can not be filled by the rules.\nSo E2 is not a / mirror.\nThe room at E2 can not follow the rules with a / mirror at F2. F2 is empty or a \\ mirror.\nThe room at E2 can not follow the rules with a / mirror at F3. F3 is empty or a \\ mirror.\nSuppose F3 is empty. Then:\nThe room at C2 can not follow the rules with a \\ mirror at C3. C3 is empty or a / mirror.\nThe room at C2 can not follow the rules with a \\ mirror at E3. E3 is empty or a / mirror.\nThe room at E2 can not follow the rules with empty at F4. So F4 is a \\ mirror.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D4. So D4 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at C2 can not follow the rules with a / mirror or a \\ mirror at C4. So C4 is empty.\nNow the room at A4 can not be filled by the rules.\nSo F3 is not empty.\nSo F3 is a \\ mirror.",
      set: [[17,2]] },
    // 3
    { hint: "(5 steps before)\nThe room at D4 can not follow the rules with a \\ mirror at F5. So F5 is empty.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at D6. So D6 is empty.\nThe room at D4 can not follow the rules with a \\ mirror at E6. E6 is empty or a / mirror.\nThe room at D4 can not follow the rules with a \\ mirror at F6. So F6 is empty.\nSuppose E5 is a / mirror. Then:\n(1 steps before)\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at D4 can not follow the rules with a / mirror at E6. So E6 is empty.\nThe room at C2 can not follow the rules with a \\ mirror at C4. C4 is empty or a / mirror.\nThe room at C5 can not follow the rules with a \\ mirror at C5. So C5 is empty.\nThe room at C5 can not follow the rules with a / mirror at B6. B6 is empty or a \\ mirror.\nThe room at C5 can not follow the rules with a / mirror at C6. C6 is empty or a \\ mirror.\nNow the room at A4 can not be filled by the rules.\nSo E5 is not a / mirror.\nSuppose E6 is a / mirror. Then:\nThe room at C5 can not follow the rules with a / mirror at C6. C6 is empty or a \\ mirror.\nThe room at D4 can not follow the rules with a / mirror or a \\ mirror at E4. So E4 is empty.\nThe room at C2 can not follow the rules with a \\ mirror at C4. C4 is empty or a / mirror.\nThe room at C5 can not follow the rules with empty at C5. C5 is a / mirror or a \\ mirror.\nThe room at C5 can not follow the rules with a / mirror or a \\ mirror at B6. So B6 is empty.\nThe room at C5 can not follow the rules with a \\ mirror at C6. So C6 is empty.\nNow the room at A4 can not be filled by the rules.\nSo E6 is not a / mirror.\nThe room at D4 can not follow the rules with empty at E4. E4 is a / mirror or a \\ mirror.\nSuppose E4 is a / mirror. Then:\nThe room at C2 can not follow the rules with a / mirror or a \\ mirror at C4. So C4 is empty.\nNow the room at A4 can not be filled by the rules.\nSo E4 is not a / mirror.\nSo E4 is a \\ mirror.",
      set: [[22,2]] },
    // 4
    { hint: "The room at C5 can not follow the rules with a / mirror at B6. B6 is empty or a \\ mirror.\nThe room at C5 can not follow the rules with a / mirror at C6. C6 is empty or a \\ mirror.\nThe room at C5 can not follow the rules with empty or a \\ mirror at C5. So C5 is a / mirror.",
      set: [[26,1]] },
    // 5
    { hint: "The room at A4 can not follow the rules with a \\ mirror at A4. A4 is empty or a / mirror.\nThe room at A4 can not follow the rules with a \\ mirror at B4. B4 is empty or a / mirror.\nSuppose B4 is empty. Then:\nNow the room at C2 can not be filled by the rules.\nSo B4 is not empty.\nSo B4 is a / mirror.",
      set: [[19,1]] },
    // 6
    { hint: "The room at A1 can not follow the rules with a / mirror or a \\ mirror at C1. So C1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A1. So A1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at B1. So B1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at D1. So D1 is empty.\nThe room at A1 can not follow the rules with a / mirror or a \\ mirror at A2. So A2 is empty.\nThe room at A1 can not follow the rules with empty or a \\ mirror at B2. So B2 is a / mirror.",
      set: [[7,1]] },
    // 7
    { hint: "The room at C2 can not follow the rules with empty or a / mirror at C2. So C2 is a \\ mirror.",
      set: [[8,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
