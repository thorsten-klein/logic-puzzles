// Word Finder, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('word-finder', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoid29yZC1maW5kZXIiLCJkIjp7Im4iOjgsImwiOiJNSEVFTEJBVElUUlNVU1ROR09PV05JQU9ITUxFQkxFVlRQUklNT1NFU1RPU0VSRUNPQ0xJTkdOSU1MQUROQVJHIiwidyI6Ik1JR0hULEdSQU5ELEFMTU9TVCxDTE9TSU5HLFRBQkxFLE5JQ0UsUFJJTUUsUk9TRSxOT1ZFTCxNT1RIRVIsU1VTVEFJTixCRUxPVyJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Look for MIGHT here.",
      set: [[0,1],[8,1],[16,1],[24,1],[32,1]] },
    // 2
    { hint: "No simple step is left. Look for GRAND here.",
      set: [[63,2],[62,2],[61,2],[60,2],[59,2]] },
    // 3
    { hint: "No simple step is left. Look for ALMOST here.",
      set: [[58,3],[57,3],[56,3],[48,3],[40,3],[41,3]] },
    // 4
    { hint: "No simple step is left. Look for CLOSING here.",
      set: [[49,4],[50,4],[42,4],[43,4],[51,4],[52,4],[53,4]] },
    // 5
    { hint: "No simple step is left. Look for TABLE here.",
      set: [[7,5],[6,5],[5,5],[4,5],[3,5]] },
    // 6
    { hint: "No simple step is left. Look for NICE here.",
      set: [[54,6],[55,6],[47,6],[39,6]] },
    // 7
    { hint: "No simple step is left. Look for PRIME here.",
      set: [[33,7],[34,7],[35,7],[36,7],[44,7]] },
    // 8
    { hint: "No simple step is left. Look for ROSE here.",
      set: [[45,8],[37,8],[38,8],[46,8]] },
    // 9
    { hint: "No simple step is left. Look for NOVEL here.",
      set: [[15,9],[23,9],[31,9],[30,9],[29,9]] },
    // 10
    { hint: "No simple step is left. Look for MOTHER here.",
      set: [[25,10],[17,10],[9,10],[1,10],[2,10],[10,10]] },
    // 11
    { hint: "No simple step is left. Look for SUSTAIN here.",
      set: [[11,11],[12,11],[13,11],[14,11],[22,11],[21,11],[20,11]] },
    // 12
    { hint: "No simple step is left. Look for BELOW here.",
      set: [[28,12],[27,12],[26,12],[18,12],[19,12]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
