// Yunikumaka, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJiIjoiMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMTAwMTAwMDAwIiwiYyI6IjAwMDAwMDAwMDEwMDAwMDAxMDAxMDEwMDAwMDAwMDAwMDAwMSIsImUiOiI0LDcsMTUsMzcsNDAsNDgsNTkifX19',
  steps: [
    // 1
    { hint: "F6 has only these rooms left: E4 E5 E6 F6, or E5 D6 E6 F6, or C6 D6 E6 F6.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 2
    { hint: "D6 has only these rooms left: E5 D6 E6 F6, or C6 D6 E6 F6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 3
    { hint: "E6 has only these rooms left: E5 D6 E6 F6, or C6 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 4
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 6
    { hint: "No room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 8
    { hint: "A1 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 9
    { hint: "A1 has only this room left: A1 B1 B2 B3.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 10
    { hint: "B2 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 11
    { hint: "B2 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "A2 has only these rooms left: A2 A3 A4 A5, or A2 A3 B3 B4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 13
    { hint: "B2 has only this room left: A1 B1 B2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 14
    { hint: "A3 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 15
    { hint: "B3 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 16
    { hint: "B3 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 17
    { hint: "A3 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 18
    { hint: "A4 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 19
    { hint: "A5 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 20
    { hint: "Every room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 21
    { hint: "B5 has only these rooms left: B4 C4 B5 B6, or B4 B5 B6 C6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: E1 F1 F2 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E3 E4 F4 F5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E3 E4 F4 F5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 25
    { hint: "E3 has only these rooms left: E3 E4 F4 E5, or E3 E4 E5 F5, or E3 E4 F4 F5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[46,2]] },
    // 26
    { hint: "D4 has only these rooms left: C2 C3 C4 D4, or C2 C3 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 27
    { hint: "F3 has only this room left: E1 F1 F2 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 D2 E2 D3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 29
    { hint: "D2 has only these rooms left: D1 D2 E2 D3, or E1 D2 E2 D3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 30
    { hint: "D1 has only this room left: D1 D2 E2 D3.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 31
    { hint: "E1 has only this room left: E1 F1 F2 F3.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 32
    { hint: "E1 has only this room left: E1 F1 F2 F3.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 33
    { hint: "F1 has only this room left: E1 F1 F2 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 34
    { hint: "D2 has only this room left: D1 D2 E2 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 35
    { hint: "D3 has only this room left: D1 D2 E2 D3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 36
    { hint: "D3 has only this room left: D1 D2 E2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 37
    { hint: "F2 has only this room left: E1 F1 F2 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 38
    { hint: "C3 has only these rooms left: C2 C3 B4 C4, or C2 C3 C4 D4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 39
    { hint: "B6 has only this room left: B4 B5 B6 C6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 40
    { hint: "C6 has only this room left: B4 B5 B6 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 B5 B6 C6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 42
    { hint: "C4 has only this room left: C2 C3 C4 D4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[17,2]] },
    // 43
    { hint: "B4 has only this room left: B4 B5 B6 C6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E5 D6 E6 F6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 45
    { hint: "E4 has only these rooms left: E3 E4 F4 E5, or E3 E4 F4 F5.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E3 E4 F4 F5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
