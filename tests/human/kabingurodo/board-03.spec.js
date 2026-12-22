// Kabingurodo, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kabingurodo', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FiaW5ndXJvZG8iLCJkIjp7Im4iOjcsImciOiIuby4uby4uLi4uLi4uby4uLi4uLi4uLi4uby4uLi4uLi4uLi4uLi4uLi4uby4uLi5vIiwiZiI6IjAwMDAwMDAyMDAwMDAwMDIwMjAyMDAwMDAwMDAwMDAyMDIwMjAwMDEwMDAwMjAxMDAifX0',
  steps: [
    // 1
    { hint: "The cells A1 and A2 can not follow the rules with black at A1. So A1 is white.",
      set: [[0,1]] },
    // 2
    { hint: "The cells A2 and A3 can not follow the rules with black at A3. So A3 is white.",
      set: [[14,1]] },
    // 3
    { hint: "The cells A2 and B2 can not follow the rules with black at B2. So B2 is white.",
      set: [[8,1]] },
    // 4
    { hint: "The cells D2 and D3 can not follow the rules with black at D2. So D2 is white.",
      set: [[10,1]] },
    // 5
    { hint: "The cells F2 and F3 can not follow the rules with black at F2. So F2 is white.",
      set: [[12,1]] },
    // 6
    { hint: "The cells B3 and B4 can not follow the rules with black at B4. So B4 is white.",
      set: [[22,1]] },
    // 7
    { hint: "The cells B3 and C3 can not follow the rules with black at C3. So C3 is white.",
      set: [[16,1]] },
    // 8
    { hint: "The cells D3 and D4 can not follow the rules with black at D4. So D4 is white.",
      set: [[24,1]] },
    // 9
    { hint: "The cells D3 and E3 can not follow the rules with black at E3. So E3 is white.",
      set: [[18,1]] },
    // 10
    { hint: "The cells F3 and F4 can not follow the rules with black at F4. So F4 is white.",
      set: [[26,1]] },
    // 11
    { hint: "The cells F3 and G3 can not follow the rules with black at G3. So G3 is white.",
      set: [[20,1]] },
    // 12
    { hint: "The white area at A4 can not follow the rules with black at A4. So A4 is white.",
      set: [[21,1]] },
    // 13
    { hint: "The cells A5 and A6 can not follow the rules with black at A5. So A5 is white.",
      set: [[28,1]] },
    // 14
    { hint: "The cells C5 and D5 can not follow the rules with black at C5. So C5 is white.",
      set: [[30,1]] },
    // 15
    { hint: "The cells D5 and D6 can not follow the rules with black at D6. So D6 is white.",
      set: [[38,1]] },
    // 16
    { hint: "The cells D5 and E5 can not follow the rules with black at E5. So E5 is white.",
      set: [[32,1]] },
    // 17
    { hint: "The cells F5 and F6 can not follow the rules with black at F6. So F6 is white.",
      set: [[40,1]] },
    // 18
    { hint: "The cells F5 and G5 can not follow the rules with black at G5. So G5 is white.",
      set: [[34,1]] },
    // 19
    { hint: "The cells A6 and A7 can not follow the rules with black at A7. So A7 is white.",
      set: [[42,1]] },
    // 20
    { hint: "The cells A6 and B6 can not follow the rules with black at B6. So B6 is white.",
      set: [[36,1]] },
    // 21
    { hint: "The cells C6 and C7 can not follow the rules with black at C6. So C6 is white.",
      set: [[37,1]] },
    // 22
    { hint: "The cells C7 and D7 can not follow the rules with black at D7. So D7 is white.",
      set: [[45,1]] },
    // 23
    { hint: "The path from E1 to G2 through E2 can not follow the rules with white at E2. So E2 is black.",
      set: [[11,2]] },
    // 24
    { hint: "The path from G2 to E4 through G4 can not follow the rules with white at G4. So G4 is black.",
      set: [[27,2]] },
    // 25
    { hint: "The white area at D1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,1]] },
    // 26
    { hint: "The white area at F1 can not follow the rules with black at F1. So F1 is white.",
      set: [[5,1]] },
    // 27
    { hint: "The white area at C2 can not follow the rules with black at C2. So C2 is white.",
      set: [[9,1]] },
    // 28
    { hint: "The white area at C4 can not follow the rules with black at C4. So C4 is white.",
      set: [[23,1]] },
    // 29
    { hint: "The white area at G6 can not follow the rules with black at G6. So G6 is white.",
      set: [[41,1]] },
    // 30
    { hint: "The path from B1 to E1 can not follow the rules with white at C1. So C1 is black.",
      set: [[2,2]] },
    // 31
    { hint: "The path from E1 to G2 through G1 can not follow the rules with white at G1. So G1 is black.",
      set: [[6,2]] },
    // 32
    { hint: "The path from E4 to B7 through B4 can not follow the rules with white at B5. So B5 is black.",
      set: [[29,2]] },
    // 33
    { hint: "The path from E4 to G7 through E7 can not follow the rules with white at F7. So F7 is black.",
      set: [[47,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
