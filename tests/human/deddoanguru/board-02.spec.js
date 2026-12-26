// Deddoanguru, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('deddoanguru', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZGVkZG9hbmd1cnUiLCJkIjp7InIiOjUsImMiOjUsImciOiIyLDAsMCwzLDAsMCwwLDAsMCwwLDAsMiwwLDEsMCwwLDAsMywyLDEsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "D4 has only these rooms left: D4 C5 D5, or D4 D5 E5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 2
    { hint: "D4 has only these rooms left: D4 C5 D5, or D4 D5 E5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 3
    { hint: "D4 has only these rooms left: D4 C5 D5, or D4 D5 E5.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 4
    { hint: "A5 has only these rooms left: B3 B4 A5 B5, or B4 C4 A5 B5, or C4 A5 B5 C5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 5
    { hint: "A5 has only these rooms left: B3 B4 A5 B5, or B4 C4 A5 B5, or C4 A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 6
    { hint: "C4 has only these rooms left: B4 C4 A5 B5, or C4 A5 B5 C5, or C4 C5 D5 E5.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 7
    { hint: "E1 has only these rooms left: D1 E1 E2 E3, or E1 E2 E3 E4.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 8
    { hint: "E2 has only these rooms left: D1 E1 E2 E3, or E1 E2 E3 E4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 9
    { hint: "E2 has only these rooms left: D1 E1 E2 E3, or E1 E2 E3 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 10
    { hint: "E3 has only these rooms left: D1 E1 E2 E3, or E1 E2 E3 E4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 11
    { hint: "D4 has only these rooms left: D4 C5 D5, or D4 D5 E5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[38,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 13
    { hint: "C1 has only these rooms left: C1 D1 C2 C3, or C1 D1 B2 C2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 14
    { hint: "E1 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 15
    { hint: "D2 has only these rooms left: D2 D3, or D2 C3 D3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 16
    { hint: "D1 has only these rooms left: C1 D1 C2 C3, or C1 D1 B2 C2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 17
    { hint: "C1 has only these rooms left: C1 D1 C2 C3, or C1 D1 B2 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 18
    { hint: "B1 has only these rooms left: A1 B1 A2 B2, or A1 B1 B2, or B1 A2 B2 B3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 19
    { hint: "C2 has only this room left: C1 D1 C2 C3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 20
    { hint: "A1 has only these rooms left: A1 B1 A2 B2, or A1 B1 B2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 21
    { hint: "B2 has only these rooms left: A1 B1 A2 B2, or A1 B1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 22
    { hint: "C2 has only this room left: C1 D1 C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 23
    { hint: "C3 has only this room left: C1 D1 C2 C3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 24
    { hint: "C3 has only this room left: C1 D1 C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 25
    { hint: "D2 has only this room left: D2 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 26
    { hint: "E3 has only this room left: E1 E2 E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 27
    { hint: "E4 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 28
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A3 B3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 30
    { hint: "B5 has only this room left: C4 A5 B5 C5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 31
    { hint: "B5 has only this room left: C4 A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 32
    { hint: "C5 has only this room left: C4 A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 33
    { hint: "D5 has only this room left: D4 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 34
    { hint: "C4 has only this room left: C4 A5 B5 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[37,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
