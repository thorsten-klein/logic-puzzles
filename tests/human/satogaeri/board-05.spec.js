// Satogaeri, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('satogaeri', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2F0b2dhZXJpIiwiZCI6eyJyIjo4LCJjIjo4LCJwIjpbWzI3LC0xLDBdLFszNiwwLDBdLFszMiwwLDBdLFsxMiwwLDBdLFsxLDEsMF0sWzE1LDAsMF0sWzUsLTEsMF0sWzU1LDMsMF0sWzU0LDIsMF0sWzYwLDAsMF0sWzU2LDIsMF0sWzI2LDIsMF0sWzM4LDAsMF1dLCJ4IjoiMGIwMjA0MDQwMzBjMDUwNTBiMDIwYTA0MDMwYzA1MDUwYjAyMGEwYTAwMGMwYzA3MGIwMjBhMGEwMDA2MGMwNzAyMDIwYTBhMDEwMTBjMGMwYTBhMGEwOTAxMDEwODBjMGEwYTA5MDkwODA4MDgwODBhMGEwOTA5MDkwODA4MDgifX0',
  steps: [
    // 1
    { hint: "The circle at H7 goes to H4. It moves exactly 3 cells, and the edge and the other circles block every other way.",
      set: [[7,31]] },
    // 2
    { hint: "The circle at G7 goes to E7. It moves exactly 2 cells, and the edge and the other circles block every other way.",
      set: [[8,52]] },
    // 3
    { hint: "The circle at D4 can not go to H4: it would cross the track of the circle at H7.\nThe circle at D4 can not stay or go to D3, D2, D1, D5, D6, D7, D8, F4 or G4: it is the only circle that can reach the room at E3.\nSo the circle at D4 goes to E4.",
      set: [[0,28]] },
    // 4
    { hint: "The circle at F1 can not go to F7 or F8: it would cross the track of the circle at G7.\nThe circle at F1 can not go to F5 or F6: the circle at E5 ends in the room at E5, and a room holds one circle.\nThe circle at F1 can not go to E1: the circle at E2 ends in the room at E1, and a room holds one circle.\nThe circle at F1 can not go to G1 or H1: the circle at H2 ends in the room at G1, and a room holds one circle.\nThe circle at F1 can not stay or go to F2, F3, D1 or C1: it is the only circle that can reach the room at F4.\nSo the circle at F1 goes to F4.",
      set: [[6,29]] },
    // 5
    { hint: "The circle at B1 can not go to B2: the circle at A5 ends in the room at B1, and a room holds one circle.\nThe circle at B1 can not go to A1: it is the only circle that can reach the room at C1.\nSo the circle at B1 goes to C1.",
      set: [[4,2]] },
    // 6
    { hint: "The circle at A8 can not go to C8: the circle at E8 ends in the room at D6, and a room holds one circle.\nSo the circle at A8 goes to A6.",
      set: [[10,40]] },
    // 7
    { hint: "The circle at C4 can not go to C2 or C6: the circle at A8 ends in the room at C2, and a room holds one circle.\nSo the circle at C4 goes to A4.",
      set: [[11,24]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
