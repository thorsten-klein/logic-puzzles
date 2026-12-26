// Kabingurodo, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kabingurodo', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FiaW5ndXJvZG8iLCJkIjp7Im4iOjgsImciOiIuLi4uby5vLm8uLi4uLi4uLi4uLi5vLi4uLi4uLi4uLi5vLm8uby4uLi4uLi4uLi5vLi4uLi5vLi4uLm8uLi4uIiwiZiI6IjAwMDAwMDAwMDAwMDAwMDAyMDIwMDAwMDAwMDAwMDAyMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMTAxMDEwMDAifX0',
  steps: [
    // 1
    { hint: "The path from E1 to G1 can not follow the rules with white at F1. So F1 is black.",
      set: [[5,2]] },
    // 2
    { hint: "The cells C2 and C3 can not follow the rules with black at C2. So C2 is white.",
      set: [[10,1]] },
    // 3
    { hint: "The cells F1 and F2 can not follow the rules with black at F2. So F2 is white.",
      set: [[13,1]] },
    // 4
    { hint: "The cells A3 and B3 can not follow the rules with black at B3. So B3 is white.",
      set: [[17,1]] },
    // 5
    { hint: "The cells C3 and D3 can not follow the rules with black at D3. So D3 is white.",
      set: [[19,1]] },
    // 6
    { hint: "The cells H3 and H4 can not follow the rules with black at H3. So H3 is white.",
      set: [[23,1]] },
    // 7
    { hint: "The cells A3 and A4 can not follow the rules with black at A4. So A4 is white.",
      set: [[24,1]] },
    // 8
    { hint: "The cells C3 and C4 can not follow the rules with black at C4. So C4 is white.",
      set: [[26,1]] },
    // 9
    { hint: "The path from F3 to F5 can not follow the rules with white at F4. So F4 is black.",
      set: [[29,2]] },
    // 10
    { hint: "The white area at G3 can not follow the rules with black at G3. So G3 is white.",
      set: [[22,1]] },
    // 11
    { hint: "The path from G1 to F3 through G3 can not follow the rules with white at G2. So G2 is black.",
      set: [[14,2]] },
    // 12
    { hint: "The white area at H1 can not follow the rules with black at H1. So H1 is white.",
      set: [[7,1]] },
    // 13
    { hint: "The cells G2 and H2 can not follow the rules with black at H2. So H2 is white.",
      set: [[15,1]] },
    // 14
    { hint: "The cells E4 and F4 can not follow the rules with black at E4. So E4 is white.",
      set: [[28,1]] },
    // 15
    { hint: "The cells F4 and G4 can not follow the rules with black at G4. So G4 is white.",
      set: [[30,1]] },
    // 16
    { hint: "The path from B5 to D5 can not follow the rules with white at C5. So C5 is black.",
      set: [[34,2]] },
    // 17
    { hint: "The path from D5 to F5 can not follow the rules with white at E5. So E5 is black.",
      set: [[36,2]] },
    // 18
    { hint: "The cells H4 and H5 can not follow the rules with black at H5. So H5 is white.",
      set: [[39,1]] },
    // 19
    { hint: "The cells C5 and C6 can not follow the rules with black at C6. So C6 is white.",
      set: [[42,1]] },
    // 20
    { hint: "The cells E5 and E6 can not follow the rules with black at E6. So E6 is white.",
      set: [[44,1]] },
    // 21
    { hint: "The white area at F6 can not follow the rules with black at F6. So F6 is white.",
      set: [[45,1]] },
    // 22
    { hint: "The cells G5 and G6 can not follow the rules with black at G6. So G6 is white.",
      set: [[46,1]] },
    // 23
    { hint: "The white area at H6 can not follow the rules with black at H6. So H6 is white.",
      set: [[47,1]] },
    // 24
    { hint: "The path from F5 to G7 through F7 can not follow the rules with white at F7. So F7 is black.",
      set: [[53,2]] },
    // 25
    { hint: "The cells E7 and F7 can not follow the rules with black at E7. So E7 is white.",
      set: [[52,1]] },
    // 26
    { hint: "The path from A7 to D8 through A8 can not follow the rules with white at B8. So B8 is black.",
      set: [[57,2]] },
    // 27
    { hint: "The cells B7 and B8 can not follow the rules with black at B7. So B7 is white.",
      set: [[49,1]] },
    // 28
    { hint: "The path from B5 to A7 through B7 can not follow the rules with white at B6. So B6 is black.",
      set: [[41,2]] },
    // 29
    { hint: "The cells A6 and B6 can not follow the rules with black at A6. So A6 is white.",
      set: [[40,1]] },
    // 30
    { hint: "The path from B5 to A7 through A5 can not follow the rules with white at A5. So A5 is black.",
      set: [[32,2]] },
    // 31
    { hint: "The white area at B4 can not follow the rules with black at B4. So B4 is white.",
      set: [[25,1]] },
    // 32
    { hint: "The path from A2 to B5 through B2 can not follow the rules with white at B2. So B2 is black.",
      set: [[9,2]] },
    // 33
    { hint: "The white area at A1 can not follow the rules with black at A1. So A1 is white.",
      set: [[0,1]] },
    // 34
    { hint: "The cells B1 and B2 can not follow the rules with black at B1. So B1 is white.",
      set: [[1,1]] },
    // 35
    { hint: "The white area at C1 can not follow the rules with black at C1. So C1 is white.",
      set: [[2,1]] },
    // 36
    { hint: "The path from E1 to A2 through A1 can not follow the rules with white at D1. So D1 is black.",
      set: [[3,2]] },
    // 37
    { hint: "The cells D1 and D2 can not follow the rules with black at D2. So D2 is white.",
      set: [[11,1]] },
    // 38
    { hint: "The white area at E2 can not follow the rules with black at E2. So E2 is white.",
      set: [[12,1]] },
    // 39
    { hint: "The path from E1 to F3 through E3 can not follow the rules with white at E3. So E3 is black.",
      set: [[20,2]] },
    // 40
    { hint: "The white area at D4 can not follow the rules with black at D4. So D4 is white.",
      set: [[27,1]] },
    // 41
    { hint: "The white area at D6 can not follow the rules with black at D6. So D6 is white.",
      set: [[43,1]] },
    // 42
    { hint: "The white area at C7 can not follow the rules with black at C7. So C7 is white.",
      set: [[50,1]] },
    // 43
    { hint: "The path from D5 to A7 through D7 can not follow the rules with white at D7. So D7 is black.",
      set: [[51,2]] },
    // 44
    { hint: "The cells F7 and F8 can not follow the rules with black at F8. So F8 is white.",
      set: [[61,1]] },
    // 45
    { hint: "The path from G7 to D8 through G8 can not follow the rules with white at G8. So G8 is black.",
      set: [[62,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
