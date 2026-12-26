// Square Jam, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwzLDIsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "C1 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 has only this room left: D1 E1 D2 E2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 3
    { hint: "E1 has only this room left: D1 E1 D2 E2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "F1 has only this room left: F1.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 5
    { hint: "C1 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 6
    { hint: "C2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "D1 has only this room left: D1 E1 D2 E2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 8
    { hint: "D2 has only this room left: D1 E1 D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 9
    { hint: "D2 has only this room left: D1 E1 D2 E2.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 10
    { hint: "E2 has only this room left: D1 E1 D2 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 11
    { hint: "E2 has only this room left: D1 E1 D2 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 12
    { hint: "F2 has only this room left: F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 13
    { hint: "E1 has only this room left: D1 E1 D2 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 14
    { hint: "C2 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 15
    { hint: "C3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 16
    { hint: "C3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 17
    { hint: "F4 has only these rooms left: D3 E3 F3 D4 E4 F4 D5 E5 F5, or D4 E4 F4 D5 E5 F5 D6 E6 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 E3 F3 D4 E4 F4 D5 E5 F5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D3 E3 F3 D4 E4 F4 D5 E5 F5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 20
    { hint: "C6 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B5 C5 B6 C6, or C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 22
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 23
    { hint: "D6 has only this room left: D6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 24
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 25
    { hint: "F5 has only this room left: D3 E3 F3 D4 E4 F4 D5 E5 F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 B1 C1 A2 B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 27
    { hint: "B3 has only these rooms left: A1 B1 C1 A2 B2 C2 A3 B3 C3, or A2 B2 A3 B3, or B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
