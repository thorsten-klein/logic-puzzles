// Snake Pit, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake-pit', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic25ha2UtcGl0IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDE0LDAsMCwwLDEsMTUsMCwyLDAsMCwxNiwwLDEsMCwxLDEzLDEsMCwxLDAsMCwwLDAiLCJwcmVzZXQiOiIwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 4
    { hint: "Every room that can hold C2 also holds D2: they share a room.",
      set: [[6,2]] },
    // 5
    { hint: "D1 has only these rooms left: A1 B1 C1 D1, or B1 C1 D1 B2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 6
    { hint: "E1 has only these rooms left: E1 E2 E3, or E1 B2 C2 D2 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: E1 B2 C2 D2 E2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only these rooms left: A2 A3 B3 C3 D3 D4, or B4 C4 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 D1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 12
    { hint: "A1 has only these rooms left: A1 B1, or A1 B1 B2, or A1 B1 C1 D1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 13
    { hint: "C1 has only this room left: A1 B1 C1 D1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 14
    { hint: "Every room that can hold C3 also holds D3: they share a room.",
      set: [[10,2]] },
    // 15
    { hint: "D2 has only this room left: E1 B2 C2 D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 16
    { hint: "D2 has only this room left: E1 B2 C2 D2 E2.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[7,2]] },
    // 17
    { hint: "E2 has only this room left: E1 B2 C2 D2 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 18
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1 D1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: E1 B2 C2 D2 E2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 21
    { hint: "B2 has only this room left: E1 B2 C2 D2 E2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 23
    { hint: "A4 has only this room left: A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 26
    { hint: "D3 has only this room left: A2 A3 B3 C3 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[11,2]] },
    // 27
    { hint: "E3 has only this room left: A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 28
    { hint: "Every room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 C4 D4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 30
    { hint: "B4 has only these rooms left: B4 C4 C5, or B4 C4 D4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[13,2]] },
    // 31
    { hint: "Every room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 32
    { hint: "C4 has only this room left: B4 C4 D4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 33
    { hint: "C4 has only this room left: B4 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[14,2]] },
    // 34
    { hint: "D4 has only this room left: B4 C4 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
