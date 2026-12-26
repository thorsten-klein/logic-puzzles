// Tetroid, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDAwMDAxMDExMDAwMDAwMTAwMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "A1 has only these rooms left: A1 B1 C1 B2, or A1 B1 B2 B3, or A1 B1 C1 D1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 2
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 3
    { hint: "B1 has only these rooms left: A1 B1 C1 B2, or A1 B1 C1 D1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 4
    { hint: "A5 has only these rooms left: B4 C4 A5 B5, or B4 A5 B5 C5, or C4 A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 5
    { hint: "E1 has only these rooms left: D1 E1 E2 E3, or E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 6
    { hint: "E2 has only these rooms left: D1 E1 E2 E3, or E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 8
    { hint: "D1 has only this room left: D1 E1 E2 E3.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 9
    { hint: "E3 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 10
    { hint: "E3 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 11
    { hint: "B1 has only this room left: A1 B1 C1 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 12
    { hint: "B2 has only this room left: A1 B1 C1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: A3 B3 C3 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "Every room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 A5 B5 C5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 16
    { hint: "B3 has only these rooms left: A3 B3 C3 B4, or A3 B3 C3 C4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 17
    { hint: "B5 has only these rooms left: B4 A5 B5 C5, or C4 A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 18
    { hint: "D4 has only these rooms left: D3 C4 D4 E4, or D3 D4 E4 E5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[15,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: A3 B3 C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 20
    { hint: "E4 has only this room left: D3 D4 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A3 B3 C3 C4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 22
    { hint: "C3 has only this room left: A3 B3 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 23
    { hint: "C4 has only this room left: A3 B3 C3 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
