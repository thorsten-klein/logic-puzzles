// Mubunanba, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mubunanba', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibXVidW5hbmJhIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwxLDAsMCwwLDEsMCwwLDAsMCwxLDEsMCwzLDAsMCwwLDAsMCwyLDIsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "E1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "A3 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 3
    { hint: "C5 has only these rooms left: A5 B5 C5, or none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 4
    { hint: "E1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 5
    { hint: "A3 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 6
    { hint: "C5 has only these rooms left: A5 B5 C5, or none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 7
    { hint: "A2 has only these rooms left: A1 A2 B2, or A2 B2 C2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[4,2]] },
    // 8
    { hint: "B2 has only these rooms left: A1 A2 B2, or A2 B2 C2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 9
    { hint: "B2 has only these rooms left: A1 A2 B2, or A2 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 10
    { hint: "B1 has only these rooms left: A1 B1 C1, or B1 C1 C2, or B1 C1 D1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 11
    { hint: "A3 has only this room left: A3 A4 B4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 12
    { hint: "A4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 13
    { hint: "A4 has only this room left: A3 A4 B4.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 14
    { hint: "B4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 15
    { hint: "B4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 16
    { hint: "B4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 17
    { hint: "B3 has only these rooms left: C2 B3 C3, or B3 C3 C4.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 18
    { hint: "C3 has only these rooms left: C2 B3 C3, or B3 C3 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 19
    { hint: "A5 has only this room left: A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 20
    { hint: "B5 has only this room left: A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only these rooms left: A1 B1 C1, or B1 C1 C2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only these rooms left: B1 C1 C2, or A2 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D1 D2 D3, or D2 E2 D3, or D2 D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B3 C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3 C4.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 27
    { hint: "C3 has only this room left: B3 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 30
    { hint: "C1 has only this room left: B1 C1 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 31
    { hint: "B2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 34
    { hint: "D3 has only these rooms left: D2 D3 D4, or D3 D4 D5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 36
    { hint: "E4 has only this room left: E3 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
