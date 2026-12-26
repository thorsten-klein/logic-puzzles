// Knossos, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCw2LDAsMCwwLDAsMCwwLDEyLDAsOCwwLDYsMTAsMCwwLDAsMTAsMCwxMCwwIn19',
  steps: [
    // 1
    { hint: "B4 has only these rooms left: B3 B4, or A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 2
    { hint: "B4 has only these rooms left: B3 B4, or A4 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 4
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[14,2]] },
    // 5
    { hint: "D5 has only this room left: E4 C5 D5 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 6
    { hint: "D5 has only this room left: E4 C5 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 7
    { hint: "Every room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 8
    { hint: "A5 has only these rooms left: A3 A4 A5 B5, or A4 A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 9
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 11
    { hint: "E1 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 12
    { hint: "E1 has only this room left: E1 E2 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 13
    { hint: "E2 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 14
    { hint: "E2 has only this room left: E1 E2 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 15
    { hint: "E3 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 16
    { hint: "E3 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 18
    { hint: "A1 has only this room left: A1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 19
    { hint: "A2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 20
    { hint: "A2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 21
    { hint: "Every room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 22
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B1 C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 24
    { hint: "D2 has only this room left: D2 D3 C4 D4.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 25
    { hint: "D2 has only this room left: D2 D3 C4 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 26
    { hint: "D3 has only this room left: D2 D3 C4 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 27
    { hint: "D3 has only this room left: D2 D3 C4 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 28
    { hint: "D4 has only this room left: D2 D3 C4 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 29
    { hint: "C4 has only this room left: D2 D3 C4 D4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 30
    { hint: "E4 has only this room left: E4 C5 D5 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 A5 B5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 32
    { hint: "C1 has only these rooms left: B1 C1 D1 B2 C2 B3 C3, or B1 C1 D1 B2 C2 C3.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 33
    { hint: "A3 has only this room left: A3 A4 A5 B5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 34
    { hint: "A4 has only this room left: A3 A4 A5 B5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 35
    { hint: "B5 has only this room left: A3 A4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 36
    { hint: "C5 has only this room left: E4 C5 D5 E5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 37
    { hint: "A4 has only this room left: A3 A4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 39
    { hint: "B2 has only this room left: B1 C1 D1 B2 C2 C3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
