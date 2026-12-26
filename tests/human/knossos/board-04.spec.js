// Knossos, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('knossos', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia25vc3NvcyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsNCw0LDAsMTIsMCwxMCwwLDAsMCwwLDAsMCw2LDEwLDQsMCwwLDAsMTQsMCwwIn19',
  steps: [
    // 1
    { hint: "E1 has only this room left: E1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "B4 has only these rooms left: B3 B4, or A4 B4, or B4 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 6
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 7
    { hint: "E1 has only this room left: E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 8
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 9
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 11
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 12
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 13
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 14
    { hint: "B4 has only these rooms left: B3 B4, or A4 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 15
    { hint: "Every room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 A5 B5 C5 D5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 17
    { hint: "C5 has only these rooms left: A3 A4 A5 B5 C5 D5, or A4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 18
    { hint: "A3 has only this room left: A3 A4 A5 B5 C5 D5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 19
    { hint: "A4 has only this room left: A3 A4 A5 B5 C5 D5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 20
    { hint: "A4 has only this room left: A3 A4 A5 B5 C5 D5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 21
    { hint: "D5 has only this room left: A3 A4 A5 B5 C5 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 B1 C1 D1 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 C3 D3 C4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 24
    { hint: "D2 has only this room left: D2 C3 D3 C4.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 25
    { hint: "D2 has only this room left: D2 C3 D3 C4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 26
    { hint: "D3 has only this room left: D2 C3 D3 C4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 27
    { hint: "E2 has only this room left: E2 E3 E4 E5.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 28
    { hint: "E3 has only this room left: E2 E3 E4 E5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 29
    { hint: "E4 has only this room left: E2 E3 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 30
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 31
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 33
    { hint: "B2 has only these rooms left: A1 B1 C1 B2 C2 B3, or A1 B1 C1 D1 B2 C2, or A1 B1 C1 B2 C2 C3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 34
    { hint: "B1 has only these rooms left: A1 B1 C1 B2 C2 B3, or A1 B1 C1 D1 B2 C2, or A1 B1 C1 B2 C2 C3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 C1 D1 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 36
    { hint: "B3 has only this room left: B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[31,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 B1 C1 D1 B2 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
