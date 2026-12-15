// Nine Letters, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nine-letters', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoibmluZS1sZXR0ZXJzIiwiZCI6eyJuIjo2LCJsIjoiQVRORVJTRVRPVERBTlRJSEdVVFBPUkFTRU1SUlJQWVJBWUVCIiwidyI6IlJBU1BCRVJSWSxEQVVHSFRFUlMsVEVNUE9SQVJZLEFUVEVOVElPTiJ9fQ',
  steps: [
    // 1
    { hint: "Look for RASPBERRY here.",
      set: [[21,1],[22,1],[23,1],[29,1],[35,1],[34,1],[28,1],[27,1],[33,1]] },
    // 2
    { hint: "Look for DAUGHTERS here.",
      set: [[10,2],[11,2],[17,2],[16,2],[15,2],[9,2],[3,2],[4,2],[5,2]] },
    // 3
    { hint: "Look for TEMPORARY here.",
      set: [[18,3],[24,3],[25,3],[19,3],[20,3],[26,3],[32,3],[31,3],[30,3]] },
    // 4
    { hint: "Look for ATTENTION here.",
      set: [[0,4],[1,4],[7,4],[6,4],[12,4],[13,4],[14,4],[8,4],[2,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
