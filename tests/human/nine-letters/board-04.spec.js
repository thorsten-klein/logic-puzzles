// Nine Letters, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nine-letters', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibmluZS1sZXR0ZXJzIiwiZCI6eyJuIjo5LCJsIjoiRUxZSFBQRUlBSUxUUkFBTExWRkVTR0FSQkFBUEVST1dFRE5UQVBXUkFWSUVSS1JPQ0lNRkZFUkRFRUFTU05BQUdOTk5ESUdUR05JT1RTRVJVIiwidyI6IlNJR05BVFVSRSxESUZGRVJFTlQsQVZBSUxBQkxFLFBBUEVSV09SSyxQQVJBR1JBUEgsTElGRVNUWUxFLFNBTkRTVE9ORSxNSUNST1dBVkUsR0FSREVOSU5HIn19',
  steps: [
    // 1
    { hint: "Look for SIGNATURE here.",
      set: [[60,1],[69,1],[70,1],[61,1],[62,1],[71,1],[80,1],[79,1],[78,1]] },
    // 2
    { hint: "Look for DIFFERENT here.",
      set: [[33,2],[42,2],[51,2],[52,2],[53,2],[44,2],[43,2],[34,2],[35,2]] },
    // 3
    { hint: "Look for AVAILABLE here.",
      set: [[26,3],[17,3],[8,3],[7,3],[16,3],[25,3],[24,3],[15,3],[6,3]] },
    // 4
    { hint: "Look for PAPERWORK here.",
      set: [[27,4],[36,4],[37,4],[28,4],[29,4],[38,4],[47,4],[46,4],[45,4]] },
    // 5
    { hint: "Look for PARAGRAPH here.",
      set: [[5,5],[14,5],[23,5],[22,5],[21,5],[12,5],[13,5],[4,5],[3,5]] },
    // 6
    { hint: "Look for LIFESTYLE here.",
      set: [[10,6],[9,6],[18,6],[19,6],[20,6],[11,6],[2,6],[1,6],[0,6]] },
    // 7
    { hint: "Look for SANDSTONE here.",
      set: [[59,7],[58,7],[67,7],[68,7],[77,7],[76,7],[75,7],[66,7],[57,7]] },
    // 8
    { hint: "Look for MICROWAVE here.",
      set: [[50,8],[49,8],[48,8],[39,8],[30,8],[31,8],[40,8],[41,8],[32,8]] },
    // 9
    { hint: "Look for GARDENING here.",
      set: [[64,9],[63,9],[54,9],[55,9],[56,9],[65,9],[74,9],[73,9],[72,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
