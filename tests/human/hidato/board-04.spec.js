// Hidato, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMzgsMCw0MSwwLDQ4LDUwLDUxLDUyLDM3LDAsMCwwLDAsMCwwLDU0LDAsMzAsMSwwLDAsNDUsMCw1NiwzNCwwLDAsMCw2LDAsMCwwLDAsMCwwLDAsMCw1LDAsMCwwLDAsMCwwLDQsNTksMTEsMTIsMCwyMSwyNCw2NCw2MSwwLDAsMCwwLDAsMCwwLDAsMCwxNCwxNSJ9fQ',
  steps: [
    // 1
    { hint: "16 must be next to 15 at H8 and at most 5 steps from 21 at B7. Only G7 is.",
      set: [[54,16]] },
    // 2
    { hint: "13 sits between 12 and 14. Only H7 touches both.",
      set: [[55,13]] },
    // 3
    { hint: "53 sits between 52 and 54. Only G2 touches both.",
      set: [[14,53]] },
    // 4
    { hint: "55 sits between 54 and 56. Only G3 touches both.",
      set: [[22,55]] },
    // 5
    { hint: "58 must be at most 2 steps from 56 at H3 and next to 59 at F6. Only G5 is.",
      set: [[38,58]] },
    // 6
    { hint: "60 sits between 59 and 61. Only F7 touches both.",
      set: [[53,60]] },
    // 7
    { hint: "10 must be at most 4 steps from 6 at E4 and next to 11 at G6. Only H5 is.",
      set: [[39,10]] },
    // 8
    { hint: "17 must be next to 16 at G7 and at most 4 steps from 21 at B7. Only F8 is.",
      set: [[61,17]] },
    // 9
    { hint: "18 must be next to 17 at F8 and at most 3 steps from 21 at B7. Only E8 is.",
      set: [[60,18]] },
    // 10
    { hint: "19 must be next to 18 at E8 and at most 2 steps from 21 at B7. Only D8 is.",
      set: [[59,19]] },
    // 11
    { hint: "20 sits between 19 and 21. Only C8 touches both.",
      set: [[58,20]] },
    // 12
    { hint: "62 must be next to 61 at E7 and at most 2 steps from 64 at D7. Only D6 is.",
      set: [[43,62]] },
    // 13
    { hint: "63 sits between 62 and 64. Only C6 touches both.",
      set: [[42,63]] },
    // 14
    { hint: "Only 22 can reach A8: no other number has a path through it. So A8 is 22.",
      set: [[56,22]] },
    // 15
    { hint: "23 sits between 22 and 24. Only B8 touches both.",
      set: [[57,23]] },
    // 16
    { hint: "25 must be next to 24 at C7 and at most 5 steps from 30 at B3. Only B6 is.",
      set: [[41,25]] },
    // 17
    { hint: "Only 26 can reach A7: no other number has a path through it. So A7 is 26.",
      set: [[48,26]] },
    // 18
    { hint: "27 must be next to 26 at A7 and at most 3 steps from 30 at B3. Only A6 is.",
      set: [[40,27]] },
    // 19
    { hint: "Only 43 can reach D3: no other number has a path through it. So D3 is 43.",
      set: [[19,43]] },
    // 20
    { hint: "Only 47 can reach D1: no other number has a path through it. So D1 is 47.",
      set: [[3,47]] },
    // 21
    { hint: "46 sits between 45 and 47. Only E2 touches both.",
      set: [[12,46]] },
    // 22
    { hint: "44 sits between 43 and 45. Only E3 touches both.",
      set: [[20,44]] },
    // 23
    { hint: "49 sits between 48 and 50. Only F2 touches both.",
      set: [[13,49]] },
    // 24
    { hint: "Only 42 can reach D2: no other number has a path through it. So D2 is 42.",
      set: [[11,42]] },
    // 25
    { hint: "Only 2 can reach D4: no other number has a path through it. So D4 is 2.",
      set: [[27,2]] },
    // 26
    { hint: "Only 32 can reach C5: no other number has a path through it. So C5 is 32.",
      set: [[34,32]] },
    // 27
    { hint: "Only 40 can reach C2: no other number has a path through it. So C2 is 40.",
      set: [[10,40]] },
    // 28
    { hint: "Only 39 can reach B1: no other number has a path through it. So B1 is 39.",
      set: [[1,39]] },
    // 29
    { hint: "Only 36 can reach B2: no other number has a path through it. So B2 is 36.",
      set: [[9,36]] },
    // 30
    { hint: "35 sits between 34 and 36. Only A3 touches both.",
      set: [[16,35]] },
    // 31
    { hint: "Only 28 can reach A5: no other number has a path through it. So A5 is 28.",
      set: [[32,28]] },
    // 32
    { hint: "29 sits between 28 and 30. Only B4 touches both.",
      set: [[25,29]] },
    // 33
    { hint: "31 sits between 30 and 32. Only C4 touches both.",
      set: [[26,31]] },
    // 34
    { hint: "33 sits between 32 and 34. Only B5 touches both.",
      set: [[33,33]] },
    // 35
    { hint: "Only 3 can reach D5: no other number has a path through it. So D5 is 3.",
      set: [[35,3]] },
    // 36
    { hint: "Only 7 can reach E5: no other number has a path through it. So E5 is 7.",
      set: [[36,7]] },
    // 37
    { hint: "8 must be next to 7 at E5 and at most 2 steps from 10 at H5. Only F4 is.",
      set: [[29,8]] },
    // 38
    { hint: "9 sits between 8 and 10. Only G4 touches both.",
      set: [[30,9]] },
    // 39
    { hint: "57 sits between 56 and 58. Only H4 touches both.",
      set: [[31,57]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
