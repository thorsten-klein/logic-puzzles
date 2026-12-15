// Shakashaka, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NiwiYiI6IjAsMCwxLDAsMCwwLDAsMCwwLDAsNCwyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "The corner point between E1, D2, D1 can not follow the rules with empty, a triangle at its top left, a triangle at its bottom right or a triangle at its bottom left at D2. So D2 is a triangle at its top right.",
      set: [[9,2]] },
    // 2
    { hint: "The corner point between D1, D2, C2 can not follow the rules with empty, a triangle at its top right or a triangle at its bottom right at C2. So C2 is a triangle at its top left.",
      set: [[8,1]] },
    // 3
    { hint: "The 2 at E2 can not follow the rules with empty at E3. So E3 is a triangle at its top right.",
      set: [[16,2]] },
    // 4
    { hint: "The corner point between F5, F6, E5 can not follow the rules with empty at E5. So E5 is a triangle at its bottom left.",
      set: [[28,4]] },
    // 5
    { hint: "The corner point between E4, E5, D5, D4 can not follow the rules with empty, a triangle at its top left or a triangle at its top right at D4. So D4 is a triangle at its bottom left.",
      set: [[21,4]] },
    // 6
    { hint: "The corner point between D3, D4, C4, C3 can not follow the rules with empty at C3. So C3 is a triangle at its bottom left.",
      set: [[14,4]] },
    // 7
    { hint: "The corner point between F3, F4, E4, E3 can not follow the rules with empty at F4. So F4 is a triangle at its top right.",
      set: [[23,2]] },
    // 8
    { hint: "The corner point between F5, F4 can not follow the rules with empty at F5. So F5 is a triangle at its bottom right.",
      set: [[29,3]] },
    // 9
    { hint: "The corner point between D4, D5, C5, C4 can not follow the rules with empty at C4. So C4 is a triangle at its top right.",
      set: [[20,2]] },
    // 10
    { hint: "The corner point between D5, D6, C5 can not follow the rules with empty or a triangle at its bottom left at C5. So C5 is a triangle at its bottom right.",
      set: [[26,3]] },
    // 11
    { hint: "The corner point between C5, B6, B5 can not follow the rules with empty at B6. So B6 is a triangle at its bottom right.",
      set: [[31,3]] },
    // 12
    { hint: "The corner point between B6, A6 can not follow the rules with empty at A6. So A6 is a triangle at its bottom left.",
      set: [[30,4]] },
    // 13
    { hint: "The corner point between A5, A6 can not follow the rules with empty or a triangle at its bottom left at A5. So A5 is a triangle at its top left.",
      set: [[24,1]] },
    // 14
    { hint: "The corner point between B4, B5, A5, A4 can not follow the rules with empty at B4. So B4 is a triangle at its top left.",
      set: [[19,1]] },
    // 15
    { hint: "The corner point between C3, C4, B4, B3 can not follow the rules with a triangle at its bottom left at B3. So B3 is a triangle at its bottom right.",
      set: [[13,3]] },
    // 16
    { hint: "The corner point between C2, C3, B3, B2 can not follow the rules with empty or a triangle at its bottom right at B2. So B2 is a triangle at its top right.",
      set: [[7,2]] },
    // 17
    { hint: "The corner point between B1, B2, A2, A1 can not follow the rules with empty, a triangle at its bottom right or a triangle at its bottom left at A2. So A2 is a triangle at its top left.",
      set: [[6,1]] },
    // 18
    { hint: "The corner point between A2, A3 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A3. So A3 is a triangle at its bottom left.",
      set: [[12,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
