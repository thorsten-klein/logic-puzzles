// Araf, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('araf', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJhZiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjUsMiwxLDMsMSwxLDAsNCwyLDMsNCwwLDEsMCwzLDcsMCwwLDQsMSwxLDMsNCwxLDQifX0',
  steps: [
    // 1
    { hint: "C1 has only these rooms left: C1 C2, or C1 B2 C2, or C1 D1.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "E2 has only this room left: E1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 3
    { hint: "E3 has only this room left: E3 E4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "D1 has only these rooms left: C1 D1, or D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 5
    { hint: "E2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 6
    { hint: "E3 has only this room left: E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 7
    { hint: "E4 has only this room left: E3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 8
    { hint: "E4 has only this room left: E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 11
    { hint: "A2 has only these rooms left: A1 A2, or A2 A3, or A2 A3 B3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 12
    { hint: "D2 has only these rooms left: C2 D2 D3, or D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 13
    { hint: "D3 has only these rooms left: C2 D2 D3, or D2 D3 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 15
    { hint: "E1 has only this room left: E1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 17
    { hint: "D3 has only this room left: D2 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 18
    { hint: "D4 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 19
    { hint: "D4 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 21
    { hint: "A3 has only this room left: A2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 A4 B4 C4 C5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B3 A4 B4 C4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 25
    { hint: "D5 has only this room left: D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 27
    { hint: "A1 has only these rooms left: A1 B1 B2, or A1 B1 B2 B3.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 28
    { hint: "A2 has only this room left: A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 30
    { hint: "C1 has only this room left: C1 D1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 31
    { hint: "C2 has only these rooms left: C2 C3, or C2 C3 C4.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 33
    { hint: "Every room that can hold B3 also holds B4: they share a room.",
      set: [[31,2]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: B3 A4 B4 C4 C5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 36
    { hint: "A4 has only these rooms left: B3 A4 B4 B5, or B3 A4 B4 C4 B5, or B3 A4 B4 C4 C5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 37
    { hint: "A5 has only this room left: A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 38
    { hint: "B4 has only this room left: B3 A4 B4 C4 C5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
