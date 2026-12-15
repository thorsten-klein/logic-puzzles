// Nine Letters, board 03 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nine-letters', 3, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoibmluZS1sZXR0ZXJzIiwiZCI6eyJuIjo2LCJsIjoiUkFNVE5FS0VUVEFNR05JU1RFRUVETk9MVlRFRFdVSVRDRVJGIiwidyI6Ik1BUktFVElORyxXT05ERVJGVUwsREVURUNUSVZFLFNUQVRFTUVOVCJ9fQ',
  steps: [
    // 1
    { hint: "Look for MARKETING here.",
      set: [[2,1],[1,1],[0,1],[6,1],[7,1],[8,1],[14,1],[13,1],[12,1]] },
    // 2
    { hint: "Look for WONDERFUL here.",
      set: [[28,2],[22,2],[21,2],[27,2],[33,2],[34,2],[35,2],[29,2],[23,2]] },
    // 3
    { hint: "Look for DETECTIVE here.",
      set: [[20,3],[19,3],[25,3],[26,3],[32,3],[31,3],[30,3],[24,3],[18,3]] },
    // 4
    { hint: "Look for STATEMENT here.",
      set: [[15,4],[9,4],[10,4],[16,4],[17,4],[11,4],[5,4],[4,4],[3,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
