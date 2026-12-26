// Mirukuti, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mirukuti', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWlydWt1dGkiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAyMDAxMDEwMDAxMDEwMDIxMDAxMTAwMDAxMDIwMDAyMDIwMDEwMDExMDAxMDAyMDIwMTAxMDExMDEwMDAyMDIxMDAwMDEwMTIwMDAyMDIwMTAyMDAwMDAwMDAxMDAxMTAxMDEifX0',
  steps: [
    // 1
    { hint: "The stem of the black circle at B1 can only go down. No T fits any other way.",
      set: [[91,1]] },
    // 2
    { hint: "The white circle at A2 can only be joined with the one at C2. No T fits any other way.",
      set: [[9,1],[10,1]] },
    // 3
    { hint: "The white circle at G1 can only be joined with the one at E1. No T fits any other way.",
      set: [[4,1],[5,1]] },
    // 4
    { hint: "The stem of the black circle at F2 can only go up. No T fits any other way.",
      set: [[95,1]] },
    // 5
    { hint: "The white circle at E6 can only be joined with the one at C6. No T fits any other way.",
      set: [[47,1],[48,1]] },
    // 6
    { hint: "Only one T fits the white circle at E6.",
      set: [[143,1]] },
    // 7
    { hint: "The white circle at D5 can only be joined with the one at A5. No T fits any other way.",
      set: [[36,1],[37,1],[38,1]] },
    // 8
    { hint: "The white circle at A3 can only be joined with the one at F3. No T fits any other way.",
      set: [[18,1],[19,1],[20,1],[21,1],[22,1]] },
    // 9
    { hint: "The white circle at A6 can only be joined with the one at A9. No T fits any other way.",
      set: [[140,1],[150,1],[160,1]] },
    // 10
    { hint: "Only one T fits the white circle at A6.",
      set: [[54,1]] },
    // 11
    { hint: "Only one T fits the white circle at D5.",
      set: [[121,1]] },
    // 12
    { hint: "Only one T fits the white circle at F3.",
      set: [[113,1]] },
    // 13
    { hint: "The stem of the black circle at G5 can only go down. No T fits any other way.",
      set: [[136,1]] },
    // 14
    { hint: "The stem of the black circle at C8 can only go to the right. No T fits any other way.",
      set: [[65,1],[66,1]] },
    // 15
    { hint: "The white circle at B8 can only be joined with the one at B10. No T fits any other way.",
      set: [[161,1],[171,1]] },
    // 16
    { hint: "The white circle at E10 can only be joined with the one at E7. No T fits any other way.",
      set: [[154,1],[164,1],[174,1]] },
    // 17
    { hint: "Only one T fits the black circle at G5.",
      set: [[50,1],[51,1]] },
    // 18
    { hint: "Only one T fits the white circle at B10.",
      set: [[73,1]] },
    // 19
    { hint: "The white circle at F10 can only be joined with the one at H10. No T fits any other way.",
      set: [[86,1],[87,1]] },
    // 20
    { hint: "Only one T fits the white circle at F10.",
      set: [[166,1],[176,1]] },
    // 21
    { hint: "The stem of the black circle at I8 can only go to the right. No T fits any other way.",
      set: [[71,1]] },
    // 22
    { hint: "Only one T fits the black circle at I8.",
      set: [[159,1],[169,1],[179,1]] },
    // 23
    { hint: "The stem of the black circle at I5 can only go up. No T fits any other way.",
      set: [[128,1]] },
    // 24
    { hint: "Suppose a line goes from H3 to I3.\nThen no T fits the circle at G2 any more. So no line goes there.",
      set: [[25,2]] },
    // 25
    { hint: "The white circle at J2 can only be joined with the one at G2. No T fits any other way.",
      set: [[15,1],[16,1],[17,1]] },
    // 26
    { hint: "The stem of the black circle at H3 can only go up. No T fits any other way.",
      set: [[107,1]] },
    // 27
    { hint: "The white circle at J4 can only be joined with the one at G4. No T fits any other way.",
      set: [[33,1],[34,1],[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
