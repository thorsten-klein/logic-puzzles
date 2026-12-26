// Sukima, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwxLDAsMCwwLDAsMCwwLDAsMCwxLDAsMSwwLDAsMCwwLDAsMSwwLDAsMCwxLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwxLDAiLCJ4IjoiMDAxMDAxMTAwMTAxMDAwMDEwMDAxMDAxMDAwMTExMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "C3 has only these rooms left: A3 B3 C3, or none (it stays outside).\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 2
    { hint: "C2 has only these rooms left: B1 B2 C2, or none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 3
    { hint: "A3 has only these rooms left: B2 A3 B3, or A3 B3 B4, or A3 B3 C3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 4
    { hint: "A3 has only these rooms left: B2 A3 B3, or A3 B3 B4, or A3 B3 C3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 5
    { hint: "B1 has only these rooms left: A1 B1 B2, or B1 B2 C2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 6
    { hint: "B2 has only these rooms left: A1 B1 B2, or B1 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 7
    { hint: "A4 has only these rooms left: A4 B4 A5, or A4 A5 A6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 8
    { hint: "A5 has only these rooms left: A4 B4 A5, or A4 A5 A6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5 A6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 11
    { hint: "A5 has only this room left: A4 A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 12
    { hint: "A6 has only this room left: A4 A5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: B5 C5 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 15
    { hint: "E6 has only this room left: D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A3 B3 C3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 17
    { hint: "B3 has only this room left: A3 B3 C3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 19
    { hint: "B5 has only these rooms left: B5 C5 B6, or B5 C5 C6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B5 C5 C6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
