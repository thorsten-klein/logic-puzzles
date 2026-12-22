// Kabingurodo, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kabingurodo', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FiaW5ndXJvZG8iLCJkIjp7Im4iOjYsImciOiIuLi4uLi4uLm8uby4uLi4uLi4uLi4uLi4uLi4uLi4uLm8uLi4iLCJmIjoiMTAyMDAyMTAwMDAwMDIwMDAyMDAyMDAwMjAwMDAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The cells B1 and C1 can not follow the rules with black at B1. So B1 is white.",
      set: [[1,1]] },
    // 2
    { hint: "The cells C1 and D1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,1]] },
    // 3
    { hint: "The cells E1 and F1 can not follow the rules with black at E1. So E1 is white.",
      set: [[4,1]] },
    // 4
    { hint: "The cells F1 and F2 can not follow the rules with black at F2. So F2 is white.",
      set: [[11,1]] },
    // 5
    { hint: "The cells B2 and B3 can not follow the rules with black at B2. So B2 is white.",
      set: [[7,1]] },
    // 6
    { hint: "The cells A3 and B3 can not follow the rules with black at A3. So A3 is white.",
      set: [[12,1]] },
    // 7
    { hint: "The cells B3 and B4 can not follow the rules with black at B4. So B4 is white.",
      set: [[19,1]] },
    // 8
    { hint: "The cells B3 and C3 can not follow the rules with black at C3. So C3 is white.",
      set: [[14,1]] },
    // 9
    { hint: "The cells E3 and F3 can not follow the rules with black at E3. So E3 is white.",
      set: [[16,1]] },
    // 10
    { hint: "The cells F3 and F4 can not follow the rules with black at F4. So F4 is white.",
      set: [[23,1]] },
    // 11
    { hint: "The cells A4 and A5 can not follow the rules with black at A4. So A4 is white.",
      set: [[18,1]] },
    // 12
    { hint: "The cells C4 and C5 can not follow the rules with black at C5. So C5 is white.",
      set: [[26,1]] },
    // 13
    { hint: "The cells C4 and D4 can not follow the rules with black at D4. So D4 is white.",
      set: [[21,1]] },
    // 14
    { hint: "The white area at E4 can not follow the rules with black at E4. So E4 is white.",
      set: [[22,1]] },
    // 15
    { hint: "The cells A5 and A6 can not follow the rules with black at A6. So A6 is white.",
      set: [[30,1]] },
    // 16
    { hint: "The cells A5 and B5 can not follow the rules with black at B5. So B5 is white.",
      set: [[25,1]] },
    // 17
    { hint: "The cells E5 and F5 can not follow the rules with black at E5. So E5 is white.",
      set: [[28,1]] },
    // 18
    { hint: "The cells F5 and F6 can not follow the rules with black at F6. So F6 is white.",
      set: [[35,1]] },
    // 19
    { hint: "The white area at B6 can not follow the rules with black at B6. So B6 is white.",
      set: [[31,1]] },
    // 20
    { hint: "The white area at E6 can not follow the rules with black at E6. So E6 is white.",
      set: [[34,1]] },
    // 21
    { hint: "The path from C2 to E2 can not follow the rules with white at D2. So D2 is black.",
      set: [[9,2]] },
    // 22
    { hint: "The cells D2 and D3 can not follow the rules with black at D3. So D3 is white.",
      set: [[15,1]] },
    // 23
    { hint: "The path from E2 to C6 through E6 can not follow the rules with white at D6. So D6 is black.",
      set: [[33,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
