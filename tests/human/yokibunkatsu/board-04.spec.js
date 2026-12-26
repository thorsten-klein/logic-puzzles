// Yokibunkatsu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMSwwLDAsMCwwLDAsMSwwLDAsMCwwLDEsMCwwLDAsMCwxLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDEsMCwwLDEsMCwwLDAsMCwwLDAsMCIsIngiOiIxMDEwMDExMDAwMDAxMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMTAxMDAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "A2 has only this room left: A2 A3 B3 B4 B5.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 2
    { hint: "D2 has only these rooms left: B1 B2 C2 D2 B3, or B1 B2 C2 D2 C3, or B1 B2 C2 D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 3
    { hint: "A4 has only these rooms left: B1 B2 A3 B3 A4, or A4 A5 A6 B6 A7.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 4
    { hint: "D1 has only this room left: D1 E1 E2 E3 E4.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 5
    { hint: "D1 has only this room left: D1 E1 E2 E3 E4.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 6
    { hint: "A6 has only these rooms left: A4 A5 A6 B6 A7, or B5 C5 D5 A6 B6, or B5 C5 A6 B6 A7.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[30,2]] },
    // 7
    { hint: "F6 has only these rooms left: F4 F5 F6 G6 F7, or F4 F5 F6 G6 G7.\nEvery room that can hold F6 also holds G6: they share a room.",
      set: [[35,2]] },
    // 8
    { hint: "G6 has only these rooms left: F4 F5 F6 G6 F7, or F4 F5 F6 G6 G7.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 9
    { hint: "C7 has only these rooms left: D5 E5 D6 C7 D7, or D5 D6 C7 D7 E7, or D6 C7 D7 E7 F7.\nEvery room that can hold C7 also holds D7: they share a room.",
      set: [[38,2]] },
    // 10
    { hint: "G7 has only this room left: F4 F5 F6 G6 G7.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 11
    { hint: "E1 has only this room left: D1 E1 E2 E3 E4.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[46,2]] },
    // 12
    { hint: "G4 has only these rooms left: G2 F3 G3 G4 G5, or G2 E3 F3 G3 G4.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 13
    { hint: "A2 has only this room left: A2 A3 B3 B4 B5.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[49,2]] },
    // 14
    { hint: "A3 has only this room left: A2 A3 B3 B4 B5.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 15
    { hint: "A3 has only this room left: A2 A3 B3 B4 B5.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[12,2]] },
    // 16
    { hint: "B3 has only this room left: A2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 17
    { hint: "B3 has only this room left: A2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 18
    { hint: "B1 has only these rooms left: B1 B2 C2 D2 C3, or B1 B2 C2 C3 D3, or B1 B2 C2 D2 D3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[43,2]] },
    // 19
    { hint: "B2 has only these rooms left: B1 B2 C2 D2 C3, or B1 B2 C2 C3 D3, or B1 B2 C2 D2 D3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[7,2]] },
    // 20
    { hint: "E2 has only this room left: D1 E1 E2 E3 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[53,2]] },
    // 21
    { hint: "E3 has only this room left: D1 E1 E2 E3 E4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 22
    { hint: "E3 has only this room left: D1 E1 E2 E3 E4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 23
    { hint: "F3 has only these rooms left: G2 F3 G3 G4 G5, or G2 F3 G3 E4 F4.\nEvery room that can hold F3 also holds G3: they share a room.",
      set: [[17,2]] },
    // 24
    { hint: "G2 has only these rooms left: G2 F3 G3 G4 G5, or G2 F3 G3 E4 F4.\nEvery room that can hold G2 also holds G3: they share a room.",
      set: [[55,2]] },
    // 25
    { hint: "B3 has only this room left: A2 A3 B3 B4 B5.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[57,2]] },
    // 26
    { hint: "E3 has only this room left: D1 E1 E2 E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[60,2]] },
    // 27
    { hint: "E4 has only this room left: D1 E1 E2 E3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 28
    { hint: "E4 has only this room left: D1 E1 E2 E3 E4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 29
    { hint: "F3 has only this room left: G2 F3 G3 G4 G5.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 30
    { hint: "E4 has only this room left: D1 E1 E2 E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 31
    { hint: "G3 has only this room left: G2 F3 G3 G4 G5.\nEvery room that can hold G3 also holds G4: they share a room.",
      set: [[62,2]] },
    // 32
    { hint: "A4 has only this room left: A4 A5 A6 B6 A7.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[63,2]] },
    // 33
    { hint: "A5 has only this room left: A4 A5 A6 B6 A7.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 34
    { hint: "B4 has only this room left: A2 A3 B3 B4 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[64,2]] },
    // 35
    { hint: "B5 has only this room left: A2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 36
    { hint: "B5 has only this room left: A2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 37
    { hint: "C5 has only these rooms left: D3 D4 C5 D5 E5, or D4 C5 D5 E5 F5, or C5 D5 E5 F5 D6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[26,2]] },
    // 38
    { hint: "G5 has only this room left: G2 F3 G3 G4 G5.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 39
    { hint: "D5 has only these rooms left: D3 D4 C5 D5 E5, or D4 C5 D5 E5 F5, or C5 D5 E5 F5 D6.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[27,2]] },
    // 40
    { hint: "D7 has only this room left: D6 C7 D7 E7 F7.\nEvery room that can hold D7 also holds E7: they share a room.",
      set: [[39,2]] },
    // 41
    { hint: "E7 has only this room left: D6 C7 D7 E7 F7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[40,2]] },
    // 42
    { hint: "F6 has only this room left: F4 F5 F6 G6 G7.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 43
    { hint: "D4 has only these rooms left: D3 D4 C5 D5 E5, or D4 C5 D5 E5 F5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[66,2]] },
    // 44
    { hint: "D6 has only this room left: D6 C7 D7 E7 F7.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 45
    { hint: "F4 has only this room left: F4 F5 F6 G6 G7.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[68,2]] },
    // 46
    { hint: "E5 has only this room left: D3 D4 C5 D5 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 47
    { hint: "G4 has only this room left: G2 F3 G3 G4 G5.\nEvery room that can hold G4 also holds G5: they share a room.",
      set: [[69,2]] },
    // 48
    { hint: "A5 has only this room left: A4 A5 A6 B6 A7.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[70,2]] },
    // 49
    { hint: "F5 has only this room left: F4 F5 F6 G6 G7.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[75,2]] },
    // 50
    { hint: "A6 has only this room left: A4 A5 A6 B6 A7.\nEvery room that can hold A6 also holds A7: they share a room.",
      set: [[77,2]] },
    // 51
    { hint: "D6 has only this room left: D6 C7 D7 E7 F7.\nEvery room that can hold D6 also holds D7: they share a room.",
      set: [[80,2]] },
    // 52
    { hint: "G6 has only this room left: F4 F5 F6 G6 G7.\nEvery room that can hold G6 also holds G7: they share a room.",
      set: [[83,2]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B1 B2 C2 D2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 54
    { hint: "C2 has only these rooms left: B1 B2 C2 D2 C3, or B1 B2 C2 D2 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[8,2]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: B1 B2 C2 D2 C3.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
