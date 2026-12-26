// Kabingurodo, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kabingurodo', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FiaW5ndXJvZG8iLCJkIjp7Im4iOjUsImciOiIuby4uby4uLi4uLi4uLm8uLi4uLm8uLm8uIiwiZiI6IjIwMDAwMDAwMDAxMTAyMDAwMDAwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "The cells A1 and A2 can not follow the rules with black at A2. So A2 is white.",
      set: [[5,1]] },
    // 2
    { hint: "The cells D2 and D3 can not follow the rules with black at D2. So D2 is white.",
      set: [[8,1]] },
    // 3
    { hint: "The path from E1 to E3 can not follow the rules with white at E2. So E2 is black.",
      set: [[9,2]] },
    // 4
    { hint: "The white area at D1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,1]] },
    // 5
    { hint: "The path from B1 to E1 can not follow the rules with white at C1. So C1 is black.",
      set: [[2,2]] },
    // 6
    { hint: "The white area at B2 can not follow the rules with black at B2. So B2 is white.",
      set: [[6,1]] },
    // 7
    { hint: "The cells C1 and C2 can not follow the rules with black at C2. So C2 is white.",
      set: [[7,1]] },
    // 8
    { hint: "The cells C3 and D3 can not follow the rules with black at C3. So C3 is white.",
      set: [[12,1]] },
    // 9
    { hint: "The cells D3 and D4 can not follow the rules with black at D4. So D4 is white.",
      set: [[18,1]] },
    // 10
    { hint: "The white area at E4 can not follow the rules with black at E4. So E4 is white.",
      set: [[19,1]] },
    // 11
    { hint: "The path from A5 to D5 can not follow the rules with white at B5. So B5 is black.",
      set: [[21,2]] },
    // 12
    { hint: "The white area at A4 can not follow the rules with black at A4. So A4 is white.",
      set: [[15,1]] },
    // 13
    { hint: "The cells B4 and B5 can not follow the rules with black at B4. So B4 is white.",
      set: [[16,1]] },
    // 14
    { hint: "The white area at C4 can not follow the rules with black at C4. So C4 is white.",
      set: [[17,1]] },
    // 15
    { hint: "The path from E3 to D5 through E5 can not follow the rules with white at E5. So E5 is black.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
