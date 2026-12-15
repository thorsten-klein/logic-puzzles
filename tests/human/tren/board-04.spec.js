// Tren, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tren', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJlbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEsMCwwLDAsMCwwLDEsMCwwLDMsMiwwLDAsMSwwLDAsMCwwLDMsMCwwLDEsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 4
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 5
    { hint: "No room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 7
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 8
    { hint: "No room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 9
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 10
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 11
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 13
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 14
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 15
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 16
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 17
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 18
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 19
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 20
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 21
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 22
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 23
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 24
    { hint: "No room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 25
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 26
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 27
    { hint: "Every room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 28
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 29
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 30
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 31
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 32
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
