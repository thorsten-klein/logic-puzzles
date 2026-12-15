// Nine Letters, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nine-letters', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibmluZS1sZXR0ZXJzIiwiZCI6eyJuIjo5LCJsIjoiRktTVVRSQU1CSVJPUkRBQ05VUkVXRUVQRUFMU0NFT1JJUlVDREFQSEFUVFNUTkFMVFVZRVJVRVJQTUVURlVCU1RFT1NJSUxFRU5SU0VNVFVBIiwidyI6IlNUUlVDVFVSRSxBVVRIT1JJVFksREVQQVJUVVJFLFNPTUVUSU1FUyxMQU5EU0NBUEUsQU1CVUxBTkNFLEZJUkVXT1JLUyxSRVBSRVNFTlQsQkVBVVRJRlVMIn19',
  steps: [
    // 1
    { hint: "Look for STRUCTURE here.",
      set: [[43,1],[42,1],[33,1],[34,1],[35,1],[44,1],[53,1],[52,1],[51,1]] },
    // 2
    { hint: "Look for AUTHORITY here.",
      set: [[40,2],[49,2],[48,2],[39,2],[30,2],[31,2],[32,2],[41,2],[50,2]] },
    // 3
    { hint: "Look for DEPARTURE here.",
      set: [[13,3],[22,3],[23,3],[14,3],[5,3],[4,3],[3,3],[12,3],[21,3]] },
    // 4
    { hint: "Look for SOMETIMES here.",
      set: [[67,4],[66,4],[57,4],[58,4],[59,4],[68,4],[77,4],[76,4],[75,4]] },
    // 5
    { hint: "Look for LANDSCAPE here.",
      set: [[47,5],[46,5],[45,5],[36,5],[27,5],[28,5],[37,5],[38,5],[29,5]] },
    // 6
    { hint: "Look for AMBULANCE here.",
      set: [[6,6],[7,6],[8,6],[17,6],[26,6],[25,6],[16,6],[15,6],[24,6]] },
    // 7
    { hint: "Look for FIREWORKS here.",
      set: [[0,7],[9,7],[18,7],[19,7],[20,7],[11,7],[10,7],[1,7],[2,7]] },
    // 8
    { hint: "Look for REPRESENT here.",
      set: [[74,8],[65,8],[56,8],[55,8],[54,8],[63,8],[72,8],[73,8],[64,8]] },
    // 9
    { hint: "Look for BEAUTIFUL here.",
      set: [[62,9],[71,9],[80,9],[79,9],[78,9],[69,9],[60,9],[61,9],[70,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
