// Renkatsu, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjUsImMiOjUsImciOiI1LDEsMyw0LDEsMiwxLDMsMyw0LDIsNCw1LDMsMiwyLDEsMSwxLDEsMywzLDIsMiwyIn19',
  steps: [
    // 1
    { hint: "D1 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "D2 has only these rooms left: E1 D2 E2 E3, or D2 E2 E3 E4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "A5 has only these rooms left: B3 C3 A4 B4 A5, or B3 A4 B4 A5, or A4 B4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 4
    { hint: "D5 has only these rooms left: B3 C3 D3 D4 D5, or D3 D4 D5, or D4 D5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 5
    { hint: "E5 has only this room left: E4 E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 6
    { hint: "B1 has only these rooms left: A1 B1 C1 D1 A2, or B1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 7
    { hint: "C1 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 8
    { hint: "D1 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 9
    { hint: "D2 has only these rooms left: E1 D2 E2 E3, or D2 E2 E3 E4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 10
    { hint: "C1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 11
    { hint: "D2 has only these rooms left: E1 D2 E2 E3, or D2 E2 E3 E4.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[7,2]] },
    // 12
    { hint: "A1 has only these rooms left: A1 B1 C1 D1 A2, or A1 A2 B2 C2 B3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 13
    { hint: "A2 has only these rooms left: A1 B1 C1 D1 A2, or A1 A2 B2 C2 B3.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 14
    { hint: "E2 has only these rooms left: E1 D2 E2 E3, or D2 E2 E3 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 15
    { hint: "E3 has only these rooms left: E1 D2 E2 E3, or D2 E2 E3 E4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 16
    { hint: "E4 has only these rooms left: D2 E2 E3 E4, or E4, or E4 E5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 17
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 18
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 19
    { hint: "No room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 20
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 21
    { hint: "A2 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 22
    { hint: "A1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 23
    { hint: "B1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 24
    { hint: "A4 has only these rooms left: A4 B4 A5, or A4 B4, or A4 B4 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 25
    { hint: "B4 has only these rooms left: A4 B4 A5, or A4 B4, or A4 B4 B5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 27
    { hint: "D3 has only this room left: D3 D4 D5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 28
    { hint: "D4 has only this room left: D3 D4 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[38,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E1 D2 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A4 B4 A5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
