// Snake Pit, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake-pit', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic25ha2UtcGl0IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMSwxLDAsMTQsMCwxNSwxLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwxMywwLDAsMCwwLDE1LDEiLCJwcmVzZXQiOiIxMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 3
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only these rooms left: C3 C4 C5 D5 E5, or A5 B5 C5 D5 E5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only these rooms left: C3 C4 C5 D5 E5, or A5 B5 C5 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 7
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1 E1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 13
    { hint: "D1 has only these rooms left: B1 C1 D1 E1, or C1 D1 E1 E2, or D1 E1 E2 E3.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 E1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 15
    { hint: "B1 has only these rooms left: B1 C1, or B1 C1 D1 E1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: B1 C1 D1 E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 C2 D2 E2 E3 E4.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 18
    { hint: "Every room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B2 C2 D2 E2 E3 E4.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: B2 C2 D2 E2 E3 E4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 21
    { hint: "D3 has only this room left: D3 C4 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 A3 B3 C3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 23
    { hint: "A3 has only these rooms left: A1 A2 A3 B3 B4, or A1 A2 A3 B3 C3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A1 A2 A3 B3 C3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 25
    { hint: "B3 has only this room left: A1 A2 A3 B3 C3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 26
    { hint: "C3 has only this room left: A1 A2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 27
    { hint: "C4 has only this room left: D3 C4 D4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 28
    { hint: "C4 has only this room left: D3 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[14,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 B4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 30
    { hint: "A4 has only these rooms left: A4 B4, or A4 B4 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 31
    { hint: "A5 has only these rooms left: A5 B5, or A5 B5 C5 D5 E5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 32
    { hint: "B4 has only this room left: A4 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
