// Anraikumozaiku, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjcsImMiOjcsImciOiIxLDEsMCwwLDEsMSwwLDAsMCwwLDAsMCwwLDEsMSwwLDEsMCwwLDEsMCwwLDEsMSwxLDEsMSwwLDEsMSwxLDAsMSwwLDAsMSwwLDAsMSwxLDAsMCwwLDAsMCwwLDAsMCwxIiwieCI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMTAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 4
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 5
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 6
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 7
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 8
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 9
    { hint: "No room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 11
    { hint: "No room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 12
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 13
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 14
    { hint: "No room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 15
    { hint: "No room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 16
    { hint: "No room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 17
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 18
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 19
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 20
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 21
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 22
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 23
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 24
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 25
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 26
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 27
    { hint: "Every room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 28
    { hint: "Every room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 29
    { hint: "Every room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 30
    { hint: "Every room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 31
    { hint: "Every room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 32
    { hint: "Every room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 33
    { hint: "Every room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 34
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 35
    { hint: "No room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 36
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 37
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 38
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 39
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 40
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 41
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 42
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 43
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 44
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 45
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 46
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 47
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold B6 also holds B7: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold E6 also holds E7: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
