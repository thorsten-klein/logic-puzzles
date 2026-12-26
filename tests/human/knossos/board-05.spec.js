// Knossos, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjYsMCwxMCwwLDAsMCw4LDgsNCwwLDAsOCwwLDAsMCwwLDAsMCwwLDAsMCwxMiwwLDAsOCJ9fQ',
  steps: [
    // 1
    { hint: "B2 has only these rooms left: B1 A2 B2, or A2 B2 A3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "E3 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "C1 has only these rooms left: B1 C1 D1 E1, or C1 D1 E1 E2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 7
    { hint: "B2 has only these rooms left: B1 A2 B2, or A2 B2 A3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 8
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 9
    { hint: "E2 has only this room left: C1 D1 E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 10
    { hint: "C1 has only these rooms left: B1 C1 D1 E1, or C1 D1 E1 E2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 11
    { hint: "D1 has only these rooms left: B1 C1 D1 E1, or C1 D1 E1 E2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 12
    { hint: "C2 has only these rooms left: C2 C3 C4, or C2 C3 D3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 13
    { hint: "C3 has only these rooms left: C2 C3 C4, or C2 C3 D3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 14
    { hint: "E3 has only this room left: E3 E4 E5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 15
    { hint: "E4 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 16
    { hint: "E4 has only this room left: E3 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 17
    { hint: "E5 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 18
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 19
    { hint: "D3 has only this room left: C2 C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 21
    { hint: "E1 has only this room left: C1 D1 E1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 B2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 23
    { hint: "B3 has only these rooms left: B3 A4 B4, or B3 B4 C4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[31,2]] },
    // 24
    { hint: "B4 has only these rooms left: B3 A4 B4, or B3 B4 C4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 27
    { hint: "A1 has only this room left: A1 B1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 28
    { hint: "B1 has only this room left: A1 B1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 29
    { hint: "A2 has only these rooms left: A2 B2 A3, or A2 A3 A4 A5 B5.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 B2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 31
    { hint: "A2 has only this room left: A2 B2 A3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[4,2]] },
    // 32
    { hint: "Every room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 34
    { hint: "C3 has only this room left: C2 C3 D3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[10,2]] },
    // 35
    { hint: "Every room that can hold C4 also holds C5: they share a room.",
      set: [[37,2]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: B3 A4 B4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
