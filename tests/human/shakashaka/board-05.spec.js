// Shakashaka, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6OCwiYiI6IjEsMSwwLDAsMCwwLDAsMCwwLDAsMCwzLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMSwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMSwwLDAsMCwwLDAiLCJwcmVzZXQiOiIwMDAwMDAwMDAwMjAwMTAzMDQwMDA0MDAwMDAyMDAwMDEwMDAwMDAyMDAwMDQwMDAwMDAwMDAxMDAzMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The corner point between H2, H1 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at H1. So H1 is a triangle at its top right.",
      set: [[7,2]] },
    // 2
    { hint: "The corner point between H1, G1 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at G1. So G1 is a triangle at its top left.",
      set: [[6,1]] },
    // 3
    { hint: "The corner point between C1, C2, B2 can not follow the rules with a triangle at its top left or a triangle at its bottom right at C1. C1 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between C1, C2, B2 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at B2. So B2 is a triangle at its top left.",
      set: [[9,1]] },
    // 4
    { hint: "The corner point between B5, A5, A4 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at B5. So B5 is a triangle at its top right.",
      set: [[33,2]] },
    // 5
    { hint: "The corner point between H4, H5, G5 can not follow the rules with a triangle at its top left or a triangle at its bottom right at H4. H4 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between H4, H5, G5 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at G5. So G5 is a triangle at its top left.",
      set: [[38,1]] },
    // 6
    { hint: "The corner point between A5, A6 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A6. So A6 is a triangle at its bottom left.",
      set: [[40,4]] },
    // 7
    { hint: "The corner point between C5, B6, B5 can not follow the rules with a triangle at its top left or a triangle at its bottom right at C5. C5 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between C5, B6, B5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at B6. So B6 is a triangle at its bottom right.",
      set: [[41,3]] },
    // 8
    { hint: "The corner point between F6, E7, E6 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at F6. So F6 is a triangle at its bottom right.",
      set: [[45,3]] },
    // 9
    { hint: "The corner point between G5, G6, F6, F5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at G6. So G6 is a triangle at its bottom left.\nThe corner point between G5, G6, F6, F5 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at F5. So F5 is a triangle at its top right.",
      set: [[37,2]] },
    // 10
    { hint: "The corner point between F4, F5, E5 can not follow the rules with a triangle at its top left or a triangle at its bottom right at F4. F4 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between F4, F5, E5 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at E5. So E5 is a triangle at its top left.",
      set: [[36,1]] },
    // 11
    { hint: "The corner point between E5, D5, D4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at D5. So D5 is a triangle at its bottom right.",
      set: [[35,3]] },
    // 12
    { hint: "The corner point between G5, G6, F6, F5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at G6. So G6 is a triangle at its bottom left.",
      set: [[46,4]] },
    // 13
    { hint: "The corner point between H6, H5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at H6. So H6 is a triangle at its bottom right.",
      set: [[47,3]] },
    // 14
    { hint: "The corner point between H6, H7, G7, G6 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at H7. So H7 is a triangle at its top right.",
      set: [[55,2]] },
    // 15
    { hint: "The corner point between B8, A8 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A8. So A8 is a triangle at its bottom left.",
      set: [[56,4]] },
    // 16
    { hint: "The corner point between A7, A8 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A7. So A7 is a triangle at its top left.",
      set: [[48,1]] },
    // 17
    { hint: "The corner point between B6, B7, A7, A6 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at B7. So B7 is a triangle at its top right.",
      set: [[49,2]] },
    // 18
    { hint: "The 1 at D2 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D1. So D1 is empty.\nThe 1 at D2 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D3. So D3 is empty.\nThe corner point between D3, C3, C2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at C3. So C3 is a triangle at its bottom right.",
      set: [[18,3]] },
    // 19
    { hint: "The corner point between D3, D4, C4, C3 can not follow the rules with a triangle at its top left or a triangle at its bottom right at D3. D3 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between D3, D4, C4, C3 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at C4. So C4 is a triangle at its top left.",
      set: [[26,1]] },
    // 20
    { hint: "The corner point between C4, C5, B5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at C5. So C5 is a triangle at its bottom left.",
      set: [[34,4]] },
    // 21
    { hint: "The corner point between G1, G2, F2, F1 can not follow the rules with a triangle at its top left, a triangle at its top right or a triangle at its bottom left at G2. G2 is empty or a triangle at its bottom right.\nThe corner point between H2, H3, G3, G2 can not follow the rules with a triangle at its top right or a triangle at its bottom left at H3. H3 is empty, a triangle at its top left or a triangle at its bottom right.\nThe corner point between H2, H3, G3, G2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at G3. So G3 is a triangle at its bottom right.",
      set: [[22,3]] },
    // 22
    { hint: "The corner point between H8, H7 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at H8. So H8 is a triangle at its bottom right.",
      set: [[63,3]] },
    // 23
    { hint: "The corner point between H8, G8 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at G8. So G8 is a triangle at its bottom left.",
      set: [[62,4]] },
    // 24
    { hint: "The 2 at C6 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at C7. So C7 is empty.\nThe 2 at C6 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D6. So D6 is empty.\nThe corner point between D6, D7, C7 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D7. So D7 is a triangle at its top left.",
      set: [[51,1]] },
    // 25
    { hint: "The corner point between E6, E7, D7, D6 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at E7. So E7 is a triangle at its top right.",
      set: [[52,2]] },
    // 26
    { hint: "The corner point between D7, D8, C7 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D8. So D8 is a triangle at its bottom left.",
      set: [[59,4]] },
    // 27
    { hint: "The corner point between E8, D8 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at E8. So E8 is a triangle at its bottom right.",
      set: [[60,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
