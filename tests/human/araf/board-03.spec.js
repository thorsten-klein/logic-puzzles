// Araf, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('araf', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJhZiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMywxLDIsMCw1LDEsMSw1LDQsMCw3LDMsNiwxLDQsMCwwLDAsMSwzLDEsMiwwLDMifX0',
  steps: [
    // 1
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "C2 has only these rooms left: C2 C3, or C2 D2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "D2 has only these rooms left: D1 E1 D2, or C2 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 5
    { hint: "D2 has only these rooms left: D1 E1 D2, or C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 6
    { hint: "A5 has only this room left: A5 B5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 7
    { hint: "D1 has only these rooms left: D1 E1 D2, or D1 E1 E2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 8
    { hint: "A5 has only this room left: A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 9
    { hint: "B5 has only this room left: A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 10
    { hint: "B5 has only this room left: A5 B5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 11
    { hint: "No room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 12
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 13
    { hint: "A1 has only these rooms left: A1 B1 A2 A3, or A1 A2 B2 A3, or A1 A2 B2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 14
    { hint: "Every room that can hold B4 also holds C4: they share a room.",
      set: [[13,2]] },
    // 15
    { hint: "C3 has only these rooms left: C2 C3, or C3 D3 D4 D5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 16
    { hint: "C3 has only these rooms left: C2 C3, or C3 D3 D4 D5.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 17
    { hint: "C5 has only this room left: D3 D4 C5 D5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 18
    { hint: "C5 has only this room left: D3 D4 C5 D5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 19
    { hint: "C3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 20
    { hint: "D5 has only this room left: D3 D4 C5 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 22
    { hint: "A2 has only these rooms left: A1 A2 B2 A3, or A1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[4,2]] },
    // 23
    { hint: "B1 has only this room left: B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 24
    { hint: "B2 has only these rooms left: A1 A2 B2 A3, or A1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 25
    { hint: "B1 has only this room left: B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 26
    { hint: "B3 has only these rooms left: A3 B3 A4 B4 C4, or A3 B3 A4 B4 C4 D4, or B3 A4 B4 C4 D4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[31,2]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 28
    { hint: "C2 has only this room left: C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 D4 C5 D5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 30
    { hint: "D3 has only these rooms left: D3 D4 C5 D5, or D3 D4 E4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 31
    { hint: "C4 has only this room left: A3 B3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 D4 C5 D5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 33
    { hint: "D4 has only this room left: D3 D4 C5 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[38,2]] },
    // 34
    { hint: "E4 has only this room left: E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1 D2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 36
    { hint: "D1 has only this room left: D1 E1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[23,2]] },
    // 37
    { hint: "E2 has only this room left: E2 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
