// Shakashaka, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NiwiYiI6IjIsMCwxLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsNSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwIiwicHJlc2V0IjoiMDAwMDIwMDAwMDAwMDQwMjAwMDIwMDIwMDAyMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The corner point between E1, D1 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D1. So D1 is a triangle at its top left.",
      set: [[3,1]] },
    // 2
    { hint: "The 0 at A1 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A2. So A2 is empty.\nThe 0 at A1 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at B1. So B1 is empty.\nThe corner point between B1, B2, A2 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at B2. So B2 is a triangle at its top left.",
      set: [[7,1]] },
    // 3
    { hint: "The corner point between C2, B2, B1 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at C2. So C2 is a triangle at its top right.",
      set: [[8,2]] },
    // 4
    { hint: "The corner point between D1, D2, C2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D2. So D2 is a triangle at its bottom left.",
      set: [[9,4]] },
    // 5
    { hint: "The corner point between E2, D3, D2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at E2. So E2 is a triangle at its bottom right.",
      set: [[10,3]] },
    // 6
    { hint: "The corner point between F4, E5, E4 can not follow the rules with a triangle at its top left or a triangle at its bottom right at F4. F4 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between F4, E5, E4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at E5. So E5 is a triangle at its bottom right.",
      set: [[28,3]] },
    // 7
    { hint: "The corner point between A2, A3 can not follow the rules with a triangle at its bottom right at A2. A2 is empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left.\nThe corner point between A2, A3 can not follow the rules with a triangle at its top right at A3. A3 is empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left.\nThe corner point between B3, B4, A4, A3 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A4. So A4 is a triangle at its top left.",
      set: [[18,1]] },
    // 8
    { hint: "The corner point between A4, A5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A5. So A5 is a triangle at its bottom left.",
      set: [[24,4]] },
    // 9
    { hint: "The corner point between D2, D3, C3, C2 can not follow the rules with a triangle at its top left, a triangle at its top right or a triangle at its bottom right at C3. C3 is empty or a triangle at its bottom left.\nThe corner point between C3, C4, B4, B3 can not follow the rules with a triangle at its bottom left at C3. So C3 is empty.\nThe corner point between C3, C4, B4, B3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at C4. So C4 is a triangle at its bottom left.",
      set: [[20,4]] },
    // 10
    { hint: "The corner point between E4, D4, D3 can not follow the rules with a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D4. D4 is empty or a triangle at its bottom left.\nThe corner point between D4, D5, C5, C4 can not follow the rules with a triangle at its bottom left at D4. So D4 is empty.\nThe corner point between D4, D5, C5, C4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D5. So D5 is a triangle at its bottom left.",
      set: [[27,4]] },
    // 11
    { hint: "The corner point between C4, C5, B5, B4 can not follow the rules with a triangle at its top left, a triangle at its top right or a triangle at its bottom right at B5. B5 is empty or a triangle at its bottom left.\nThe corner point between B5, B6, A6, A5 can not follow the rules with a triangle at its bottom left at B5. So B5 is empty.\nThe corner point between B5, B6, A6, A5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at B6. So B6 is a triangle at its bottom left.",
      set: [[31,4]] },
    // 12
    { hint: "The corner point between C6, B6 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at C6. So C6 is a triangle at its bottom right.",
      set: [[32,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
