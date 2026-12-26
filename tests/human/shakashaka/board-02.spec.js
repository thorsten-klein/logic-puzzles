// Shakashaka, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NSwiYiI6IjAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDEsNCwwLDAsMCwwLDAsMCwwLDMiLCJwcmVzZXQiOiIwMDAwMDAwMjAwMDAwMDMwMDAwMDAwMDMwIn19',
  steps: [
    // 1
    { hint: "The corner point between E3, E2 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at E2. So E2 is a triangle at its top right.",
      set: [[9,2]] },
    // 2
    { hint: "The corner point between D5, C5 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at C5. So C5 is a triangle at its bottom left.",
      set: [[22,4]] },
    // 3
    { hint: "The corner point between C4, C5, B5 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at C4. So C4 is a triangle at its top left.",
      set: [[17,1]] },
    // 4
    { hint: "The corner point between E2, E3, D3, D2 can not follow the rules with a triangle at its top left at D3. D3 is empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left.\nThe corner point between D3, D4, C4, C3 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at D4. So D4 is a triangle at its top right.",
      set: [[18,2]] },
    // 5
    { hint: "The corner point between E3, E4, D4, D3 can not follow the rules with a triangle at its top right or a triangle at its bottom left at E4. E4 is empty, a triangle at its top left or a triangle at its bottom right.\nThe corner point between E3, E4, D4, D3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D3. So D3 is a triangle at its bottom left.",
      set: [[13,4]] },
    // 6
    { hint: "The corner point between D2, D3, C3, C2 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D2. So D2 is a triangle at its top left.",
      set: [[8,1]] },
    // 7
    { hint: "The corner point between D2, D3, C3, C2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom left at C3. So C3 is a triangle at its bottom right.",
      set: [[12,3]] },
    // 8
    { hint: "The corner point between C3, C4, B3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at B3. So B3 is a triangle at its bottom left.",
      set: [[11,4]] },
    // 9
    { hint: "The corner point between B2, B3, A3 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at B2. So B2 is a triangle at its top left.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
