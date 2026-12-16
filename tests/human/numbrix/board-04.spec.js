// Numbrix, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAsMCwwLDQ2LDAsNDgsMCwwLDAsNDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNTcsMCwwLDAsMzQsMCwwLDEsNjQsMCwwLDAsMCwwLDAsMTAsMCwxNiwyOCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwyMCwwIn19',
  steps: [
    // 1
    { hint: "47 sits between 46 and 48. Only E1 touches both.",
      set: [[4,47]] },
    // 2
    { hint: "The numbers between 57 and 64 must form one path. 62 fits only in H3.",
      set: [[23,62]] },
    // 3
    { hint: "63 sits between 62 and 64. Only H4 touches both.",
      set: [[31,63]] },
    // 4
    { hint: "61 must be at most 4 steps from 57 at G3 and next to 62 at H3. Only H2 is.",
      set: [[15,61]] },
    // 5
    { hint: "Only 26 can reach A8: no other number has a path through it. So A8 is 26.",
      set: [[56,26]] },
    // 6
    { hint: "21 must be next to 20 at G8 and at most 5 steps from 26 at A8. Only F8 is.",
      set: [[61,21]] },
    // 7
    { hint: "22 must be next to 21 at F8 and at most 4 steps from 26 at A8. Only E8 is.",
      set: [[60,22]] },
    // 8
    { hint: "23 must be next to 22 at E8 and at most 3 steps from 26 at A8. Only D8 is.",
      set: [[59,23]] },
    // 9
    { hint: "24 must be next to 23 at D8 and at most 2 steps from 26 at A8. Only C8 is.",
      set: [[58,24]] },
    // 10
    { hint: "25 sits between 24 and 26. Only B8 touches both.",
      set: [[57,25]] },
    // 11
    { hint: "27 sits between 26 and 28. Only A7 touches both.",
      set: [[48,27]] },
    // 12
    { hint: "Only 30 can reach B7: no other number has a path through it. So B7 is 30.",
      set: [[49,30]] },
    // 13
    { hint: "29 sits between 28 and 30. Only B6 touches both.",
      set: [[41,29]] },
    // 14
    { hint: "31 must be next to 30 at B7 and at most 3 steps from 34 at C4. Only C7 is.",
      set: [[50,31]] },
    // 15
    { hint: "32 must be next to 31 at C7 and at most 2 steps from 34 at C4. Only C6 is.",
      set: [[42,32]] },
    // 16
    { hint: "33 sits between 32 and 34. Only C5 touches both.",
      set: [[34,33]] },
    // 17
    { hint: "Only 37 can reach A5: no other number has a path through it. So A5 is 37.",
      set: [[32,37]] },
    // 18
    { hint: "35 must be next to 34 at C4 and at most 2 steps from 37 at A5. Only B4 is.",
      set: [[25,35]] },
    // 19
    { hint: "39 must be at most 2 steps from 37 at A5 and at most 2 steps from 41 at B2. Only A3 is.",
      set: [[16,39]] },
    // 20
    { hint: "38 sits between 37 and 39. Only A4 touches both.",
      set: [[24,38]] },
    // 21
    { hint: "36 sits between 35 and 37. Only B5 touches both.",
      set: [[33,36]] },
    // 22
    { hint: "Only 43 can reach A1: no other number has a path through it. So A1 is 43.",
      set: [[0,43]] },
    // 23
    { hint: "44 must be next to 43 at A1 and at most 2 steps from 46 at D1. Only B1 is.",
      set: [[1,44]] },
    // 24
    { hint: "42 sits between 41 and 43. Only A2 touches both.",
      set: [[8,42]] },
    // 25
    { hint: "40 sits between 39 and 41. Only B3 touches both.",
      set: [[17,40]] },
    // 26
    { hint: "45 sits between 44 and 46. Only C1 touches both.",
      set: [[2,45]] },
    // 27
    { hint: "Only 52 can reach C2: no other number has a path through it. So C2 is 52.",
      set: [[10,52]] },
    // 28
    { hint: "49 must be next to 48 at F1 and at most 3 steps from 52 at C2. Only F2 is.",
      set: [[13,49]] },
    // 29
    { hint: "50 must be next to 49 at F2 and at most 2 steps from 52 at C2. Only E2 is.",
      set: [[12,50]] },
    // 30
    { hint: "51 sits between 50 and 52. Only D2 touches both.",
      set: [[11,51]] },
    // 31
    { hint: "53 must be next to 52 at C2 and at most 4 steps from 57 at G3. Only C3 is.",
      set: [[18,53]] },
    // 32
    { hint: "54 must be next to 53 at C3 and at most 3 steps from 57 at G3. Only D3 is.",
      set: [[19,54]] },
    // 33
    { hint: "55 must be next to 54 at D3 and at most 2 steps from 57 at G3. Only E3 is.",
      set: [[20,55]] },
    // 34
    { hint: "56 sits between 55 and 57. Only F3 touches both.",
      set: [[21,56]] },
    // 35
    { hint: "2 must be next to 1 at F4 and at most 8 steps from 10 at F5. Only E4 is.",
      set: [[28,2]] },
    // 36
    { hint: "58 must be next to 57 at G3 and at most 3 steps from 61 at H2. Only G2 is.",
      set: [[14,58]] },
    // 37
    { hint: "59 must be next to 58 at G2 and at most 2 steps from 61 at H2. Only G1 is.",
      set: [[6,59]] },
    // 38
    { hint: "60 sits between 59 and 61. Only H1 touches both.",
      set: [[7,60]] },
    // 39
    { hint: "Only 6 can reach D7: no other number has a path through it. So D7 is 6.",
      set: [[51,6]] },
    // 40
    { hint: "Only 3 can reach D4: no other number has a path through it. So D4 is 3.",
      set: [[27,3]] },
    // 41
    { hint: "4 must be next to 3 at D4 and at most 2 steps from 6 at D7. Only D5 is.",
      set: [[35,4]] },
    // 42
    { hint: "5 sits between 4 and 6. Only D6 touches both.",
      set: [[43,5]] },
    // 43
    { hint: "7 must be next to 6 at D7 and at most 3 steps from 10 at F5. Only E7 is.",
      set: [[52,7]] },
    // 44
    { hint: "Only 19 can reach H8: no other number has a path through it. So H8 is 19.",
      set: [[63,19]] },
    // 45
    { hint: "17 must be next to 16 at H5 and at most 2 steps from 19 at H8. Only H6 is.",
      set: [[47,17]] },
    // 46
    { hint: "15 must be at most 5 steps from 10 at F5 and next to 16 at H5. Only G5 is.",
      set: [[38,15]] },
    // 47
    { hint: "14 must be at most 4 steps from 10 at F5 and next to 15 at G5. Only G6 is.",
      set: [[46,14]] },
    // 48
    { hint: "18 sits between 17 and 19. Only H7 touches both.",
      set: [[55,18]] },
    // 49
    { hint: "Only 13 can reach G7: no other number has a path through it. So G7 is 13.",
      set: [[54,13]] },
    // 50
    { hint: "11 must be next to 10 at F5 and at most 2 steps from 13 at G7. Only F6 is.",
      set: [[45,11]] },
    // 51
    { hint: "9 must be at most 2 steps from 7 at E7 and next to 10 at F5. Only E5 is.",
      set: [[36,9]] },
    // 52
    { hint: "8 sits between 7 and 9. Only E6 touches both.",
      set: [[44,8]] },
    // 53
    { hint: "12 sits between 11 and 13. Only F7 touches both.",
      set: [[53,12]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
