// Shakashaka, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shakashaka', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2hha2FzaGFrYSIsImQiOnsibiI6NywiYiI6IjAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwzLDAsMCwwLDEsMCwxLDAsMCwxLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The corner point between F5, E5, E4 can not follow the rules with empty, a triangle at its top left or a triangle at its bottom right at E5. So E5 is a triangle at its top right.",
      set: [[32,2]] },
    // 2
    { hint: "The corner point between E4, E5, D5 can not follow the rules with empty, a triangle at its top right or a triangle at its bottom right at D5. So D5 is a triangle at its top left.",
      set: [[31,1]] },
    // 3
    { hint: "The corner point between G6, F6, F5 can not follow the rules with empty, a triangle at its top left or a triangle at its bottom right at F6. So F6 is a triangle at its top right.",
      set: [[40,2]] },
    // 4
    { hint: "The corner point between C4, C5, B4 can not follow the rules with a triangle at its bottom left at B4. So B4 is a triangle at its bottom right.",
      set: [[22,3]] },
    // 5
    { hint: "The corner point between C4, B4, B3 can not follow the rules with empty or a triangle at its bottom right at B3. So B3 is a triangle at its top right.",
      set: [[15,2]] },
    // 6
    { hint: "The corner point between B2, B3, A3, A2 can not follow the rules with empty, a triangle at its bottom right or a triangle at its bottom left at A3. So A3 is a triangle at its top left.",
      set: [[14,1]] },
    // 7
    { hint: "The corner point between A3, A4 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A4. So A4 is a triangle at its bottom left.",
      set: [[21,4]] },
    // 8
    { hint: "The corner point between C2, B2, B1 can not follow the rules with empty at B1. So B1 is a triangle at its top right.",
      set: [[1,2]] },
    // 9
    { hint: "The corner point between B1, A1 can not follow the rules with empty or a triangle at its bottom right at A1. So A1 is a triangle at its top left.",
      set: [[0,1]] },
    // 10
    { hint: "The corner point between A1, A2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at A2. So A2 is a triangle at its bottom left.",
      set: [[7,4]] },
    // 11
    { hint: "The corner point between B2, B3, A3, A2 can not follow the rules with empty at B2. So B2 is a triangle at its bottom right.",
      set: [[8,3]] },
    // 12
    { hint: "The corner point between G6, G7, F7, F6 can not follow the rules with empty at F7. So F7 is a triangle at its bottom right.",
      set: [[47,3]] },
    // 13
    { hint: "The corner point between F7, E7 can not follow the rules with empty at E7. So E7 is a triangle at its bottom left.",
      set: [[46,4]] },
    // 14
    { hint: "The corner point between E6, E7, D7, D6 can not follow the rules with empty at D6. So D6 is a triangle at its bottom left.",
      set: [[38,4]] },
    // 15
    { hint: "The corner point between D6, D7, C7, C6 can not follow the rules with empty at C6. So C6 is a triangle at its top right.",
      set: [[37,2]] },
    // 16
    { hint: "The corner point between C5, C6, B6 can not follow the rules with a triangle at its top right at B6. So B6 is a triangle at its top left.",
      set: [[36,1]] },
    // 17
    { hint: "The corner point between B6, B7, A7, A6 can not follow the rules with empty at B7. So B7 is a triangle at its bottom left.",
      set: [[43,4]] },
    // 18
    { hint: "The corner point between C7, B7 can not follow the rules with empty at C7. So C7 is a triangle at its bottom right.",
      set: [[44,3]] },
    // 19
    { hint: "Suppose G2 is empty. Then:\nThe 1 at G3 can not follow the rules with empty at F3. So F3 is a triangle at its bottom right.\nThe corner point between G2, G1 can not follow the rules with a triangle at its top right at G1. So G1 is empty.\nNow the corner point between G2, F3, F2 can not be filled by the rules.\nSo G2 is not empty.\nSo G2 is a triangle at its bottom right.",
      set: [[13,3]] },
    // 20
    { hint: "The corner point between G2, G1 can not follow the rules with empty at G1. So G1 is a triangle at its top right.",
      set: [[6,2]] },
    // 21
    { hint: "The corner point between G1, F1 can not follow the rules with empty, a triangle at its top right or a triangle at its bottom right at F1. So F1 is a triangle at its top left.",
      set: [[5,1]] },
    // 22
    { hint: "The corner point between G2, F3, F2 can not follow the rules with empty at F2. So F2 is a triangle at its bottom left.",
      set: [[12,4]] },
    // 23
    { hint: "The corner point between E2, E3, D3, D2 can not follow the rules with a triangle at its top right at E3. So E3 is a triangle at its bottom right.",
      set: [[18,3]] },
    // 24
    { hint: "The corner point between F2, F3, E3, E2 can not follow the rules with empty or a triangle at its bottom right at E2. So E2 is a triangle at its top right.",
      set: [[11,2]] },
    // 25
    { hint: "The corner point between E1, E2, D2, D1 can not follow the rules with empty, a triangle at its top right, a triangle at its bottom right or a triangle at its bottom left at D2. So D2 is a triangle at its top left.",
      set: [[10,1]] },
    // 26
    { hint: "The corner point between D2, D3, C2 can not follow the rules with empty, a triangle at its top left, a triangle at its top right or a triangle at its bottom right at D3. So D3 is a triangle at its bottom left.",
      set: [[17,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
