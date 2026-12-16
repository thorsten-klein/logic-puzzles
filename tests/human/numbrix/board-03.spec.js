// Numbrix, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsNDUsMCwwLDQsMCwwLDQ5LDQ0LDEsMCwzOSwwLDAsMCw0MywwLDAsMCwwLDIyLDAsMCwwLDAsMCwyNCwyMSwyMCwwLDAsMCwwLDAsMCwwLDAsMCwzNCwwIn19',
  steps: [
    // 1
    { hint: "3 must be at most 2 steps from 1 at E3 and next to 4 at G2. Only F2 is.",
      set: [[12,3]] },
    // 2
    { hint: "5 must be next to 4 at G2 and at most 15 steps from 20 at C6. Only G1 is.",
      set: [[6,5]] },
    // 3
    { hint: "6 must be next to 5 at G1 and at most 14 steps from 20 at C6. Only F1 is.",
      set: [[5,6]] },
    // 4
    { hint: "7 must be next to 6 at F1 and at most 13 steps from 20 at C6. Only E1 is.",
      set: [[4,7]] },
    // 5
    { hint: "23 sits between 22 and 24. Only A5 touches both.",
      set: [[28,23]] },
    // 6
    { hint: "25 must be next to 24 at A6 and at most 9 steps from 34 at F7. Only A7 is.",
      set: [[42,25]] },
    // 7
    { hint: "26 must be next to 25 at A7 and at most 8 steps from 34 at F7. Only B7 is.",
      set: [[43,26]] },
    // 8
    { hint: "27 must be next to 26 at B7 and at most 7 steps from 34 at F7. Only C7 is.",
      set: [[44,27]] },
    // 9
    { hint: "28 must be next to 27 at C7 and at most 6 steps from 34 at F7. Only D7 is.",
      set: [[45,28]] },
    // 10
    { hint: "41 must be at most 2 steps from 39 at G3 and at most 2 steps from 43 at D4. Only F4 is.",
      set: [[26,41]] },
    // 11
    { hint: "37 must be at most 3 steps from 34 at F7 and at most 2 steps from 39 at G3. Only G5 is.",
      set: [[34,37]] },
    // 12
    { hint: "38 sits between 37 and 39. Only G4 touches both.",
      set: [[27,38]] },
    // 13
    { hint: "40 sits between 39 and 41. Only F3 touches both.",
      set: [[19,40]] },
    // 14
    { hint: "2 sits between 1 and 3. Only E2 touches both.",
      set: [[11,2]] },
    // 15
    { hint: "8 must be next to 7 at E1 and at most 12 steps from 20 at C6. Only D1 is.",
      set: [[3,8]] },
    // 16
    { hint: "9 must be next to 8 at D1 and at most 11 steps from 20 at C6. Only C1 is.",
      set: [[2,9]] },
    // 17
    { hint: "42 sits between 41 and 43. Only E4 touches both.",
      set: [[25,42]] },
    // 18
    { hint: "46 must be next to 45 at D2 and at most 3 steps from 49 at C3. Only C2 is.",
      set: [[9,46]] },
    // 19
    { hint: "10 must be next to 9 at C1 and at most 10 steps from 20 at C6. Only B1 is.",
      set: [[1,10]] },
    // 20
    { hint: "47 must be next to 46 at C2 and at most 2 steps from 49 at C3. Only B2 is.",
      set: [[8,47]] },
    // 21
    { hint: "11 must be next to 10 at B1 and at most 9 steps from 20 at C6. Only A1 is.",
      set: [[0,11]] },
    // 22
    { hint: "12 must be next to 11 at A1 and at most 8 steps from 20 at C6. Only A2 is.",
      set: [[7,12]] },
    // 23
    { hint: "13 must be next to 12 at A2 and at most 7 steps from 20 at C6. Only A3 is.",
      set: [[14,13]] },
    // 24
    { hint: "48 sits between 47 and 49. Only B3 touches both.",
      set: [[15,48]] },
    // 25
    { hint: "14 must be next to 13 at A3 and at most 6 steps from 20 at C6. Only A4 is.",
      set: [[21,14]] },
    // 26
    { hint: "15 must be next to 14 at A4 and at most 5 steps from 20 at C6. Only B4 is.",
      set: [[22,15]] },
    // 27
    { hint: "16 must be next to 15 at B4 and at most 4 steps from 20 at C6. Only C4 is.",
      set: [[23,16]] },
    // 28
    { hint: "17 must be next to 16 at C4 and at most 3 steps from 20 at C6. Only C5 is.",
      set: [[30,17]] },
    // 29
    { hint: "18 must be next to 17 at C5 and at most 2 steps from 20 at C6. Only D5 is.",
      set: [[31,18]] },
    // 30
    { hint: "19 sits between 18 and 20. Only D6 touches both.",
      set: [[38,19]] },
    // 31
    { hint: "29 must be next to 28 at D7 and at most 5 steps from 34 at F7. Only E7 is.",
      set: [[46,29]] },
    // 32
    { hint: "30 must be next to 29 at E7 and at most 4 steps from 34 at F7. Only E6 is.",
      set: [[39,30]] },
    // 33
    { hint: "Only 31 can reach E5: no other number has a path through it. So E5 is 31.",
      set: [[32,31]] },
    // 34
    { hint: "32 must be next to 31 at E5 and at most 2 steps from 34 at F7. Only F5 is.",
      set: [[33,32]] },
    // 35
    { hint: "33 sits between 32 and 34. Only F6 touches both.",
      set: [[40,33]] },
    // 36
    { hint: "35 must be next to 34 at F7 and at most 2 steps from 37 at G5. Only G7 is.",
      set: [[48,35]] },
    // 37
    { hint: "36 sits between 35 and 37. Only G6 touches both.",
      set: [[41,36]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
