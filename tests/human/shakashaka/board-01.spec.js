// Shakashaka, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NCwiYiI6IjAsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDEiLCJwcmVzZXQiOiIwMDAwMDIxMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The corner point between C2, C3, B3, B2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at C3. So C3 is a triangle at its bottom left.\nThe corner point between C2, C3, B3, B2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at B3. So B3 is a triangle at its bottom right.",
      set: [[9,3]] },
    // 2
    { hint: "The corner point between C2, C3, B3, B2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at C3. So C3 is a triangle at its bottom left.",
      set: [[10,4]] },
    // 3
    { hint: "The 1 at B1 can not follow the rules with a triangle at its top left, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A1. So A1 is empty.\nThe corner point between B2, A2, A1 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at A2. So A2 is a triangle at its top left.",
      set: [[4,1]] },
    // 4
    { hint: "The corner point between A2, A3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A3. So A3 is a triangle at its bottom left.",
      set: [[8,4]] },
    // 5
    { hint: "The corner point between D1 can not follow the rules with a triangle at its top left or a triangle at its bottom right at D1. D1 is empty, a triangle at its top right or a triangle at its bottom left.\nThe corner point between D1, D2, C2, C1 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at D2. So D2 is a triangle at its top right.",
      set: [[7,2]] },
    // 6
    { hint: "The corner point between D3, D2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at D3. So D3 is a triangle at its bottom right.",
      set: [[11,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
