// Tren, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tren', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJlbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwzLDEsMCwwLDAsMCwwLDEsMywwLDAsMCwwLDAsMCw0LDMsMCwxLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "D1 has only these rooms left: D1 E1, or D1 D2, or D1 D2 D3.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "B2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "B2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "D5 has only these rooms left: D3 D4 D5, or D4 D5, or none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 5
    { hint: "E5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 6
    { hint: "B2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 7
    { hint: "B2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 8
    { hint: "B3 has only these rooms left: A3 B3, or A3 B3 C3, or none (it stays outside).\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 9
    { hint: "B4 has only these rooms left: A4 B4 C4, or none (it stays outside), or B4 C4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 10
    { hint: "E5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 11
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 12
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 13
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only these rooms left: C1 C2, or none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 C4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 21
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 23
    { hint: "D1 has only this room left: D1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[23,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 32
    { hint: "B5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 E4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
