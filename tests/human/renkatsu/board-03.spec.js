// Renkatsu, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjUsImMiOjUsImciOiIzLDEsMSwyLDEsMiwyLDMsMiwyLDIsMSwyLDEsNCwyLDEsMSwzLDEsNCwzLDIsNSwxIn19',
  steps: [
    // 1
    { hint: "A2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "D1 has only these rooms left: C1 D1 C2, or C1 D1, or D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 3
    { hint: "A2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 4
    { hint: "A3 has only this room left: A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 5
    { hint: "E5 has only these rooms left: A5 B5 C5 D5 E5, or E5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 6
    { hint: "A1 has only these rooms left: A1 B1 A2, or A1 B1 B2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 7
    { hint: "B1 has only these rooms left: A1 B1 A2, or A1 B1 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 8
    { hint: "A3 has only this room left: A3 B3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 9
    { hint: "B3 has only this room left: A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "B3 has only this room left: A3 B3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 11
    { hint: "B3 has only this room left: A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 12
    { hint: "A4 has only these rooms left: A4 B4 A5 B5, or A4 B4, or A4 B4 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 13
    { hint: "B4 has only these rooms left: A4 B4 A5 B5, or A4 B4, or A4 B4 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 14
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 15
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 B2 C2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 17
    { hint: "D1 has only this room left: D1 E1.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 18
    { hint: "E1 has only this room left: D1 E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 19
    { hint: "Every room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 21
    { hint: "D2 has only these rooms left: D2 D3, or D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 22
    { hint: "D3 has only these rooms left: D2 D3, or D2 D3 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 23
    { hint: "D3 has only these rooms left: D2 D3, or D2 D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 24
    { hint: "E3 has only these rooms left: E2 E3 D4 E4, or E2 E3 D4 E4 D5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 27
    { hint: "B2 has only this room left: C1 B2 C2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 28
    { hint: "C2 has only this room left: C1 B2 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 29
    { hint: "A1 has only this room left: A1 B1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 30
    { hint: "C3 has only this room left: C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 31
    { hint: "C4 has only this room left: C3 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 32
    { hint: "C5 has only this room left: A5 B5 C5 D5 E5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 33
    { hint: "D5 has only this room left: A5 B5 C5 D5 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 34
    { hint: "D5 has only this room left: A5 B5 C5 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 36
    { hint: "D4 has only this room left: E2 E3 D4 E4.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[15,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 B4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 38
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
