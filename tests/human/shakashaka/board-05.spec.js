// Shakashaka, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6OCwiYiI6IjAsMCwwLDAsMywwLDAsMCwxLDMsMCwwLDUsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDQsMCwwLDQifX0',
  steps: [
    // 1
    { hint: "The corner point between E3, D2 can not follow the rules with a triangle at its top right at D2. So D2 is a triangle at its bottom right.",
      set: [[11,3]] },
    // 2
    { hint: "The corner point between D1, D2, C2, C1 can not follow the rules with a triangle at its top left at C2. So C2 is a triangle at its bottom left.",
      set: [[10,4]] },
    // 3
    { hint: "The corner point between C1, C2, B1 can not follow the rules with empty at C1. So C1 is a triangle at its top left.",
      set: [[2,1]] },
    // 4
    { hint: "The corner point between D1, C1 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at D1. So D1 is a triangle at its top right.",
      set: [[3,2]] },
    // 5
    { hint: "The corner point between G1, G2, F2, F1 can not follow the rules with a triangle at its bottom right at F2. So F2 is a triangle at its top left.",
      set: [[13,1]] },
    // 6
    { hint: "The corner point between F2, F3, E3 can not follow the rules with a triangle at its bottom right at E3. So E3 is a triangle at its top left.",
      set: [[20,1]] },
    // 7
    { hint: "The corner point between G3, F4, F3 can not follow the rules with empty at G3. So G3 is a triangle at its bottom right.",
      set: [[22,3]] },
    // 8
    { hint: "The corner point between G3, F4, F3 can not follow the rules with empty at F4. So F4 is a triangle at its bottom right.",
      set: [[29,3]] },
    // 9
    { hint: "The corner point between H7 can not follow the rules with a triangle at its top right or a triangle at its bottom left at H7. So H7 is a triangle at its bottom right.",
      set: [[55,3]] },
    // 10
    { hint: "The corner point between H7, H6 can not follow the rules with empty or a triangle at its bottom right at H6. So H6 is a triangle at its top right.",
      set: [[47,2]] },
    // 11
    { hint: "The corner point between G8 can not follow the rules with a triangle at its top right or a triangle at its bottom left at G8. So G8 is a triangle at its bottom right.",
      set: [[62,3]] },
    // 12
    { hint: "The corner point between G8, F8 can not follow the rules with empty at F8. So F8 is a triangle at its bottom left.",
      set: [[61,4]] },
    // 13
    { hint: "The corner point between H2, H3, G3, G2 can not follow the rules with empty at H2. So H2 is a triangle at its bottom right.",
      set: [[15,3]] },
    // 14
    { hint: "The corner point between H2, H1 can not follow the rules with empty at H1. So H1 is a triangle at its top right.",
      set: [[7,2]] },
    // 15
    { hint: "The corner point between H1, G1 can not follow the rules with empty or a triangle at its bottom right at G1. So G1 is a triangle at its top left.",
      set: [[6,1]] },
    // 16
    { hint: "The corner point between H4, H5, G5 can not follow the rules with empty or a triangle at its top left at G5. So G5 is a triangle at its top right.",
      set: [[38,2]] },
    // 17
    { hint: "The corner point between G5, F5, F4 can not follow the rules with empty, a triangle at its top right or a triangle at its bottom right at F5. So F5 is a triangle at its top left.",
      set: [[37,1]] },
    // 18
    { hint: "The corner point between F7, F8, E7 can not follow the rules with empty or a triangle at its bottom right at E7. So E7 is a triangle at its bottom left.",
      set: [[52,4]] },
    // 19
    { hint: "The corner point between F5, F6, E6, E5 can not follow the rules with empty at E6. So E6 is a triangle at its top left.",
      set: [[44,1]] },
    // 20
    { hint: "The corner point between D6, D7, C7 can not follow the rules with empty or a triangle at its top left at C7. So C7 is a triangle at its top right.",
      set: [[50,2]] },
    // 21
    { hint: "The corner point between D7, D8, C8, C7 can not follow the rules with empty, a triangle at its top right or a triangle at its bottom left at C8. So C8 is a triangle at its bottom right.",
      set: [[58,3]] },
    // 22
    { hint: "The corner point between C8, B8 can not follow the rules with empty at B8. So B8 is a triangle at its bottom left.",
      set: [[57,4]] },
    // 23
    { hint: "Suppose C5 is a triangle at its bottom left. Then:\n(3 steps before)\nThe corner point between C5, B6, B5 can not follow the rules with a triangle at its top right at B5. B5 is empty or a triangle at its bottom right.\nThe corner point between D5, D6, C5 can not follow the rules with a triangle at its bottom left at D5. So D5 is a triangle at its bottom right.\nThe corner point between E5, E6, D6, D5 can not follow the rules with a triangle at its bottom right at E5. So E5 is empty.\nThe corner point between A6, A7 can not follow the rules with a triangle at its bottom left at A7. So A7 is empty.\nThe corner point between B6, B7, A7, A6 can not follow the rules with a triangle at its top left at B7. So B7 is empty.\nThe corner point between B6, B7, A7, A6 can not follow the rules with a triangle at its bottom left at A6. So A6 is empty.\nNow the corner point between C7, B7, B6 can not be filled by the rules.\nSo C5 is not a triangle at its bottom left.\nThe corner point between C5, B6, B5 can not follow the rules with a triangle at its bottom right at B6. So B6 is a triangle at its top right.",
      set: [[41,2]] },
    // 24
    { hint: "The corner point between B5, B6, A6, A5 can not follow the rules with empty, a triangle at its bottom right or a triangle at its bottom left at A6. So A6 is a triangle at its top left.",
      set: [[40,1]] },
    // 25
    { hint: "The corner point between D5, D6, C5 can not follow the rules with empty or a triangle at its bottom right at D5. So D5 is a triangle at its bottom left.",
      set: [[35,4]] },
    // 26
    { hint: "The corner point between D4, D5, C5, C4 can not follow the rules with a triangle at its top right at D4. So D4 is a triangle at its top left.",
      set: [[27,1]] },
    // 27
    { hint: "The corner point between F4, F5, E5, E4 can not follow the rules with empty at E5. So E5 is a triangle at its bottom right.",
      set: [[36,3]] },
    // 28
    { hint: "The corner point between A6, A7 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A7. So A7 is a triangle at its bottom left.",
      set: [[48,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
