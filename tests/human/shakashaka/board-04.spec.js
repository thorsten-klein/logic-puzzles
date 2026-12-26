// Shakashaka, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NywiYiI6IjAsMCwwLDAsMCwwLDAsMCwwLDEsMiwxLDIsMSwwLDAsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDAiLCJwcmVzZXQiOiIwMDAwMDAwMDAwMDAwMDAzMDAwMDAwMDAxMjEwMDIwMDAwMDAwMjAwMDAwNDAwNDAwIn19',
  steps: [
    // 1
    { hint: "The corner point between C3, B3, B2 can not follow the rules with a triangle at its top right or a triangle at its bottom left at C3. C3 is empty, a triangle at its top left or a triangle at its bottom right.\nThe corner point between C3, B3, B2 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at B2. So B2 is a triangle at its top right.",
      set: [[8,2]] },
    // 2
    { hint: "The corner point between F4, F5, E5, E4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at F5. So F5 is a triangle at its bottom left.\nThe corner point between F4, F5, E5, E4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at E5. So E5 is a triangle at its bottom right.",
      set: [[32,3]] },
    // 3
    { hint: "The corner point between F4, F5, E5, E4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at F5. So F5 is a triangle at its bottom left.",
      set: [[33,4]] },
    // 4
    { hint: "The corner point between A1 can not follow the rules with a triangle at its top right or a triangle at its bottom left at A1. A1 is empty, a triangle at its top left or a triangle at its bottom right.\nThe corner point between B1, B2, A2, A1 can not follow the rules with a triangle at its top left or a triangle at its bottom right at B1. B1 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between B1, B2, A2, A1 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A2. So A2 is a triangle at its top left.",
      set: [[7,1]] },
    // 5
    { hint: "The corner point between A2, A3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A3. So A3 is a triangle at its bottom left.",
      set: [[14,4]] },
    // 6
    { hint: "The corner point between G3 can not follow the rules with a triangle at its top left or a triangle at its bottom right at G3. G3 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between G3, G4, F4, F3 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at G4. So G4 is a triangle at its top right.",
      set: [[27,2]] },
    // 7
    { hint: "The corner point between G5, G4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at G5. So G5 is a triangle at its bottom right.",
      set: [[34,3]] },
    // 8
    { hint: "The corner point between D6, C7, C6 can not follow the rules with a triangle at its top left or a triangle at its bottom right at D6. D6 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between D6, C7, C6 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at C7. So C7 is a triangle at its bottom right.",
      set: [[44,3]] },
    // 9
    { hint: "The corner point between F7, E7 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at F7. So F7 is a triangle at its bottom right.",
      set: [[47,3]] },
    // 10
    { hint: "The corner point between A3, A4 can not follow the rules with a triangle at its top right or a triangle at its bottom left at A4. A4 is empty, a triangle at its top left or a triangle at its bottom right.\nThe corner point between B4, B5, A5, A4 can not follow the rules with a triangle at its top left or a triangle at its bottom right at B4. B4 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between B4, B5, A5, A4 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A5. So A5 is a triangle at its top left.",
      set: [[28,1]] },
    // 11
    { hint: "The corner point between A5, A6 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A6. So A6 is a triangle at its bottom left.",
      set: [[35,4]] },
    // 12
    { hint: "The 1 at C4 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at C3. So C3 is empty.\nThe 1 at C4 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at C5. So C5 is empty.\nThe corner point between D4, D5, C5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D5. So D5 is a triangle at its bottom left.",
      set: [[31,4]] },
    // 13
    { hint: "The corner point between D5, D6, C6, C5 can not follow the rules with a triangle at its top right or a triangle at its bottom left at D6. D6 is empty, a triangle at its top left or a triangle at its bottom right.\nThe corner point between E6, E7, D6 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at E6. So E6 is a triangle at its top left.",
      set: [[39,1]] },
    // 14
    { hint: "The corner point between F5, F6, E6, E5 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at F6. So F6 is a triangle at its top right.",
      set: [[40,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
