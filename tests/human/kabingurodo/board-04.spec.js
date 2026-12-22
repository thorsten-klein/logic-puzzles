// Kabingurodo, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kabingurodo', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FiaW5ndXJvZG8iLCJkIjp7Im4iOjcsImciOiIuby4uLi4uLi4uby4uLi4uLi4uLi4uby5vLi4uLi4uLi4uLi4uby4uby4uLi4uLi4uIiwiZiI6IjAwMDAwMDIwMDAwMjAwMjAwMDAwMDAwMDAyMDIwMDAwMDAwMDAwMDAwMDAyMDAwMjAifX0',
  steps: [
    // 1
    { hint: "The cells E1 and E2 can not follow the rules with black at E1. So E1 is white.",
      set: [[4,1]] },
    // 2
    { hint: "The cells F1 and G1 can not follow the rules with black at F1. So F1 is white.",
      set: [[5,1]] },
    // 3
    { hint: "The cells G1 and G2 can not follow the rules with black at G2. So G2 is white.",
      set: [[13,1]] },
    // 4
    { hint: "The cells A2 and A3 can not follow the rules with black at A2. So A2 is white.",
      set: [[7,1]] },
    // 5
    { hint: "The cells E2 and E3 can not follow the rules with black at E3. So E3 is white.",
      set: [[18,1]] },
    // 6
    { hint: "The cells E2 and F2 can not follow the rules with black at F2. So F2 is white.",
      set: [[12,1]] },
    // 7
    { hint: "The cells A3 and A4 can not follow the rules with black at A4. So A4 is white.",
      set: [[21,1]] },
    // 8
    { hint: "The cells A3 and B3 can not follow the rules with black at B3. So B3 is white.",
      set: [[15,1]] },
    // 9
    { hint: "The cells G3 and G4 can not follow the rules with black at G3. So G3 is white.",
      set: [[20,1]] },
    // 10
    { hint: "The cells E4 and E5 can not follow the rules with black at E5. So E5 is white.",
      set: [[32,1]] },
    // 11
    { hint: "The cells E4 and F4 can not follow the rules with black at F4. So F4 is white.",
      set: [[26,1]] },
    // 12
    { hint: "The cells G4 and G5 can not follow the rules with black at G5. So G5 is white.",
      set: [[34,1]] },
    // 13
    { hint: "The white area at A6 can not follow the rules with black at A6. So A6 is white.",
      set: [[35,1]] },
    // 14
    { hint: "The cells B6 and B7 can not follow the rules with black at B6. So B6 is white.",
      set: [[36,1]] },
    // 15
    { hint: "The white area at G6 can not follow the rules with black at G6. So G6 is white.",
      set: [[41,1]] },
    // 16
    { hint: "The cells A7 and B7 can not follow the rules with black at A7. So A7 is white.",
      set: [[42,1]] },
    // 17
    { hint: "The cells B7 and C7 can not follow the rules with black at C7. So C7 is white.",
      set: [[44,1]] },
    // 18
    { hint: "The cells E7 and F7 can not follow the rules with black at E7. So E7 is white.",
      set: [[46,1]] },
    // 19
    { hint: "The cells F7 and G7 can not follow the rules with black at G7. So G7 is white.",
      set: [[48,1]] },
    // 20
    { hint: "The path from B1 to B4 can not follow the rules with white at B2. So B2 is black.",
      set: [[8,2]] },
    // 21
    { hint: "The white area at A1 can not follow the rules with black at A1. So A1 is white.",
      set: [[0,1]] },
    // 22
    { hint: "The white area at C1 can not follow the rules with black at C1. So C1 is white.",
      set: [[2,1]] },
    // 23
    { hint: "The cells B2 and C2 can not follow the rules with black at C2. So C2 is white.",
      set: [[9,1]] },
    // 24
    { hint: "The path from B1 to D2 through D1 can not follow the rules with white at D1. So D1 is black.",
      set: [[3,2]] },
    // 25
    { hint: "The white area at F3 can not follow the rules with black at F3. So F3 is white.",
      set: [[19,1]] },
    // 26
    { hint: "The path from D2 to D4 can not follow the rules with white at D3. So D3 is black.",
      set: [[17,2]] },
    // 27
    { hint: "The cells C3 and D3 can not follow the rules with black at C3. So C3 is white.",
      set: [[16,1]] },
    // 28
    { hint: "The white area at F5 can not follow the rules with black at F5. So F5 is white.",
      set: [[33,1]] },
    // 29
    { hint: "The path from B4 to D4 can not follow the rules with white at C4. So C4 is black.",
      set: [[23,2]] },
    // 30
    { hint: "The cells C4 and C5 can not follow the rules with black at C5. So C5 is white.",
      set: [[30,1]] },
    // 31
    { hint: "The white area at D5 can not follow the rules with black at D5. So D5 is white.",
      set: [[31,1]] },
    // 32
    { hint: "The path from B4 to C6 through B6 can not follow the rules with white at B5. So B5 is black.",
      set: [[29,2]] },
    // 33
    { hint: "The cells A5 and B5 can not follow the rules with black at A5. So A5 is white.",
      set: [[28,1]] },
    // 34
    { hint: "The path from D4 to C6 through D6 can not follow the rules with white at D6. So D6 is black.",
      set: [[38,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
