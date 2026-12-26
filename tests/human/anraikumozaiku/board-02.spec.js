// Anraikumozaiku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIxLDAsMSwxLDEsMSwwLDAsMCwwLDEsMCwwLDEsMCwwLDAsMCwwLDAsMCwxLDEsMCwxIiwieCI6IjAwMDAwMDEwMTAwMDAwMTAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "D1 has only this room left: D1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 has only this room left: D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 4
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 5
    { hint: "E4 has only these rooms left: D4 E4 D5 E5, or E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 6
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 14
    { hint: "A4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 15
    { hint: "B3 has only this room left: A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 16
    { hint: "A5 has only these rooms left: A4 B4 A5 B5, or A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 17
    { hint: "A4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 18
    { hint: "B4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[36,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C1 C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "C4 has only this room left: C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[37,2]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
