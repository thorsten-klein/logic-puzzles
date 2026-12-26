// Sashigane, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashigane', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlnYW5lIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiOCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNSwwLDAsMCwwLDAsMCwwLDAsNCwwLDAsNyJ9fQ',
  steps: [
    // 1
    { hint: "A1 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 2
    { hint: "B1 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 3
    { hint: "B1 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 4
    { hint: "C1 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 5
    { hint: "A1 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 6
    { hint: "A2 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 7
    { hint: "A2 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 8
    { hint: "A3 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5, or A1 B1 C1 D1 E1 A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: A1 B1 C1 D1 A2 A3 A4.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 10
    { hint: "A3 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 11
    { hint: "A4 has only these rooms left: A1 B1 C1 D1 A2 A3 A4, or A1 B1 C1 A2 A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "Every room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: B2 C2 D2 D3 D4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 14
    { hint: "Every room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 15
    { hint: "C3 has only these rooms left: B3 C3 C4 C5, or C3 D3 C4 C5.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 16
    { hint: "C3 has only these rooms left: B3 C3 C4 C5, or C3 D3 C4 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 17
    { hint: "C4 has only these rooms left: B3 C3 C4 C5, or C3 D3 C4 C5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 18
    { hint: "C4 has only these rooms left: B3 C3 C4 C5, or C3 D3 C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 19
    { hint: "C4 has only these rooms left: B3 C3 C4 C5, or C3 D3 C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[37,2]] },
    // 20
    { hint: "B5 has only this room left: B4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 21
    { hint: "C5 has only these rooms left: B3 C3 C4 C5, or C3 D3 C4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 22
    { hint: "Every room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3 C4 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: B2 C2 D2 D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 25
    { hint: "E3 has only these rooms left: E1 E2 E3 E4 D5 E5, or E1 E2 E3 D4 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: B2 C2 D2 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 27
    { hint: "E4 has only this room left: E1 E2 E3 E4 D5 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: A1 B1 C1 D1 A2 A3 A4.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 C2 D2 D3 D4.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 30
    { hint: "B3 has only this room left: B3 C3 C4 C5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 31
    { hint: "C2 has only these rooms left: B2 C2 D2 D3, or B2 C2 D2 D3 D4, or B2 C2 D2 D3 D4 D5.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[6,2]] },
    // 32
    { hint: "B3 has only this room left: B3 C3 C4 C5.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 33
    { hint: "D2 has only these rooms left: B2 C2 D2 D3, or B2 C2 D2 D3 D4, or B2 C2 D2 D3 D4 D5.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 34
    { hint: "B4 has only this room left: B4 A5 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[36,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A1 B1 C1 D1 A2 A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 36
    { hint: "C1 has only this room left: A1 B1 C1 D1 A2 A3 A4.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 37
    { hint: "A5 has only this room left: B4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: B2 C2 D2 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
