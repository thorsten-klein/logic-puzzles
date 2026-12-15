// Creek, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMC4wLi4uLi4uMi4uMzIuLjAuMS4uMTAwLi4uMS4uLjAifX0',
  steps: [
    // 1
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[3,2],[4,2]] },
    // 2
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[0,2],[5,2]] },
    // 3
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[9,1],[14,1]] },
    // 4
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[11,2],[12,2],[16,2],[17,2]] },
    // 5
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[6,1],[10,1]] },
    // 6
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[13,2],[18,2],[19,2]] },
    // 7
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[8,1]] },
    // 8
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[21,2],[22,2]] },
    // 9
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[23,2]] },
    // 10
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
