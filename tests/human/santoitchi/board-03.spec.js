// Santoitchi, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwyLDAsMCwwLDAsMCwwLDAsMywwLDAsMSwxLDIsMiwwLDAsMiwwLDEsMCwwLDIsMCwwLDAsMCwwLDAsMCwxLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "D3 has only these rooms left: D1 D2 D3, or C2 D2 D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 2
    { hint: "D3 has only these rooms left: D1 D2 D3, or C2 D2 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 3
    { hint: "A1 has only these rooms left: none (it stays outside), or A1 B1 C1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 4
    { hint: "D3 has only these rooms left: D1 D2 D3, or C2 D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 5
    { hint: "F5 has only these rooms left: E5 F5 E6, or none (it stays outside), or F5 E6 F6.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 6
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 7
    { hint: "No room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 8
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only these rooms left: none (it stays outside), or D1 D2 D3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: D1 D2 D3, or C2 D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "A2 has only these rooms left: none (it stays outside), or A2 B2 B3.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 B5 B6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 17
    { hint: "B4 has only these rooms left: B4 B5 B6, or B4 B5 C5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 18
    { hint: "B5 has only these rooms left: B4 B5 B6, or B4 B5 C5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C3 C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B4 B5 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 21
    { hint: "B5 has only this room left: B4 B5 B6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 22
    { hint: "B6 has only this room left: B4 B5 B6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 23
    { hint: "B6 has only this room left: B4 B5 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C3 C4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5 C6 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D5 C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only these rooms left: E1 F1 E2, or none (it stays outside).\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 D2 D3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 34
    { hint: "C3 has only this room left: C3 C4 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 35
    { hint: "C6 has only these rooms left: C5 C6 D6, or D5 C6 D6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 36
    { hint: "D4 has only these rooms left: D4 E4 D5, or D4 E4 E5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 37
    { hint: "E3 has only these rooms left: F2 E3 F3, or E3 F3 F4.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 38
    { hint: "E3 has only these rooms left: F2 E3 F3, or E3 F3 F4.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 39
    { hint: "E6 has only these rooms left: E5 E6 F6, or F5 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 40
    { hint: "C4 has only this room left: C3 C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 41
    { hint: "C5 has only this room left: C3 C4 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: E3 F3 F4.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 43
    { hint: "F3 has only this room left: E3 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 45
    { hint: "E4 has only this room left: D4 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 46
    { hint: "E5 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 F1 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
