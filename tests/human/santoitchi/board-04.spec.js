// Santoitchi, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwwLDEsMCwwLDAsMSwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwyLDAsMSwwLDIsMSwyLDAsMSwwLDIsMCw0LDAsMCwwLDAsMCw0LDAsMCwwLDAsMSwxLDAsMCwzLDAifX0',
  steps: [
    // 1
    { hint: "F1 has only these rooms left: D1 E1 F1, or none (it stays outside).\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "E4 has only these rooms left: E2 E3 E4, or D3 E3 E4, or E3 F3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 3
    { hint: "E4 has only these rooms left: E2 E3 E4, or D3 E3 E4, or E3 F3 E4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 4
    { hint: "C7 has only these rooms left: B6 C6 C7, or C6 C7 D7, or C7 D7 E7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 5
    { hint: "F1 has only these rooms left: D1 E1 F1, or none (it stays outside).\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 6
    { hint: "E4 has only these rooms left: E2 E3 E4, or D3 E3 E4, or E3 F3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 7
    { hint: "G6 has only these rooms left: F6 G6 F7, or none (it stays outside), or G6 F7 G7.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 8
    { hint: "No room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 C2 D2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 11
    { hint: "D1 has only these rooms left: D1 E1 E2, or D1 E1 F1.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 13
    { hint: "B1 has only these rooms left: A1 B1 A2, or none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C1 C2 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 16
    { hint: "E2 has only these rooms left: D1 E1 E2, or none (it stays outside), or E2 E3 E4.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2 F3 F4.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E2 E3 E4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: F2 F3 F4.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 B5 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F2 F3 F4.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C4 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A6 A7 B7.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: B6 C6 C7.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: D6 E6 D7.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: B6 C6 C7.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: D6 E6 D7.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1 F1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 38
    { hint: "E1 has only this room left: D1 E1 F1.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG3 has only this room left: G1 G2 G3.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 44
    { hint: "G4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: C4 B5 C5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C4 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 52
    { hint: "D6 has only these rooms left: D6 E6 D7, or D6 E6 E7.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[33,2]] },
    // 53
    { hint: "E5 has only these rooms left: E5 F5 F6, or E5 F5 G5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 54
    { hint: "E5 has only these rooms left: E5 F5 F6, or E5 F5 G5.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[28,2]] },
    // 55
    { hint: "F7 has only these rooms left: F6 F7 G7, or G6 F7 G7.\nEvery room that can hold F7 also holds G7: they share a room.",
      set: [[41,2]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: E5 F5 G5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 57
    { hint: "F5 has only this room left: E5 F5 G5.\nEvery room that can hold F5 also holds G5: they share a room.",
      set: [[29,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: B6 C6 C7.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 59
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: D6 E6 D7.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 60
    { hint: "D6 has only this room left: D6 E6 D7.\nEvery room that can hold D6 also holds D7: they share a room.",
      set: [[80,2]] },
    // 61
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
