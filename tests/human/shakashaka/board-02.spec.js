// Shakashaka, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NSwiYiI6IjAsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMywxLDAsMCw0LDAifX0',
  steps: [
    // 1
    { hint: "The 2 at D5 can not follow the rules with empty at D4. So D4 is a triangle at its bottom right.",
      set: [[18,3]] },
    // 2
    { hint: "The corner point between E3, D4, D3 can not follow the rules with empty, a triangle at its bottom right or a triangle at its bottom left at D3. So D3 is a triangle at its top right.",
      set: [[13,2]] },
    // 3
    { hint: "The corner point between D2, D3, C3 can not follow the rules with a triangle at its top left at D2. So D2 is a triangle at its bottom left.",
      set: [[8,4]] },
    // 4
    { hint: "The corner point between D1, D2, C1 can not follow the rules with empty or a triangle at its top right at D1. So D1 is a triangle at its top left.",
      set: [[3,1]] },
    // 5
    { hint: "The corner point between E1, D1 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at E1. So E1 is a triangle at its top right.",
      set: [[4,2]] },
    // 6
    { hint: "The corner point between E2, E1 can not follow the rules with empty at E2. So E2 is a triangle at its bottom right.",
      set: [[9,3]] },
    // 7
    { hint: "The corner point between D2, D3, C3 can not follow the rules with empty, a triangle at its top right or a triangle at its bottom right at C3. So C3 is a triangle at its top left.",
      set: [[12,1]] },
    // 8
    { hint: "The corner point between C5 can not follow the rules with a triangle at its top right or a triangle at its bottom left at C5. So C5 is a triangle at its bottom right.",
      set: [[22,3]] },
    // 9
    { hint: "The corner point between C5, B5 can not follow the rules with empty at B5. So B5 is a triangle at its bottom left.",
      set: [[21,4]] },
    // 10
    { hint: "The corner point between C3, C4, B4, B3 can not follow the rules with empty at B4. So B4 is a triangle at its top left.",
      set: [[16,1]] },
    // 11
    { hint: "The corner point between C3, C4, B4, B3 can not follow the rules with a triangle at its bottom left at B3. So B3 is a triangle at its bottom right.",
      set: [[11,3]] },
    // 12
    { hint: "The corner point between C3, B3, B2 can not follow the rules with a triangle at its bottom right at B2. So B2 is a triangle at its top right.",
      set: [[6,2]] },
    // 13
    { hint: "The corner point between B1, B2, A2, A1 can not follow the rules with empty, a triangle at its bottom right or a triangle at its bottom left at A2. So A2 is a triangle at its top left.",
      set: [[5,1]] },
    // 14
    { hint: "The corner point between A2, A3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A3. So A3 is a triangle at its bottom left.",
      set: [[10,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
