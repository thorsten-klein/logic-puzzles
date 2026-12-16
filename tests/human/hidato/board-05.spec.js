// Hidato, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiODEsMCwwLDAsMCwwLDAsMCw0MywwLDgwLDM1LDM3LDAsMzIsMCw2NCwwLDAsMjUsMzYsMCwzOCwwLDAsNDUsMCwwLDAsNzMsNzIsMCwwLDAsNDYsMCwwLDAsMCwyMiwwLDAsNTksMCw2MSw3NiwwLDAsMCw2OCw5LDAsMCwwLDAsMTUsMCwwLDAsMCw1NiwwLDAsMCwwLDAsMSw2LDAsMCw1MywwLDAsMTgsMiwwLDAsMCwwLDUxLDAifX0',
  steps: [
    // 1
    { hint: "23 must be next to 22 at D5 and at most 2 steps from 25 at B3. Only C5 is.",
      set: [[38,23]] },
    // 2
    { hint: "24 sits between 23 and 25. Only B4 touches both.",
      set: [[28,24]] },
    // 3
    { hint: "44 sits between 43 and 45. Only I2 touches both.",
      set: [[17,44]] },
    // 4
    { hint: "42 must be at most 4 steps from 38 at E3 and next to 43 at I1. Only H1 is.",
      set: [[7,42]] },
    // 5
    { hint: "47 must be next to 46 at H4 and at most 4 steps from 51 at H9. Only H5 is.",
      set: [[43,47]] },
    // 6
    { hint: "60 sits between 59 and 61. Only H6 touches both.",
      set: [[52,60]] },
    // 7
    { hint: "62 must be next to 61 at I5 and at most 2 steps from 64 at H2. Only I4 is.",
      set: [[35,62]] },
    // 8
    { hint: "63 sits between 62 and 64. Only I3 touches both.",
      set: [[26,63]] },
    // 9
    { hint: "65 must be next to 64 at H2 and at most 3 steps from 68 at E6. Only G3 is.",
      set: [[24,65]] },
    // 10
    { hint: "74 must be next to 73 at C4 and at most 2 steps from 76 at A6. Only B5 is.",
      set: [[37,74]] },
    // 11
    { hint: "77 must be next to 76 at A6 and at most 3 steps from 80 at B2. Only A5 is.",
      set: [[36,77]] },
    // 12
    { hint: "75 sits between 74 and 76. Only B6 touches both.",
      set: [[46,75]] },
    // 13
    { hint: "78 must be next to 77 at A5 and at most 2 steps from 80 at B2. Only A4 is.",
      set: [[27,78]] },
    // 14
    { hint: "79 sits between 78 and 80. Only A3 touches both.",
      set: [[18,79]] },
    // 15
    { hint: "26 must be next to 25 at B3 and at most 6 steps from 32 at F2. Only A2 is.",
      set: [[9,26]] },
    // 16
    { hint: "27 must be next to 26 at A2 and at most 5 steps from 32 at F2. Only B1 is.",
      set: [[1,27]] },
    // 17
    { hint: "28 must be next to 27 at B1 and at most 4 steps from 32 at F2. Only C1 is.",
      set: [[2,28]] },
    // 18
    { hint: "29 must be next to 28 at C1 and at most 3 steps from 32 at F2. Only D1 is.",
      set: [[3,29]] },
    // 19
    { hint: "34 must be at most 2 steps from 32 at F2 and next to 35 at C2. Only D3 is.",
      set: [[21,34]] },
    // 20
    { hint: "33 sits between 32 and 34. Only E2 touches both.",
      set: [[13,33]] },
    // 21
    { hint: "30 must be next to 29 at D1 and at most 2 steps from 32 at F2. Only E1 is.",
      set: [[4,30]] },
    // 22
    { hint: "31 sits between 30 and 32. Only F1 touches both.",
      set: [[5,31]] },
    // 23
    { hint: "Only 41 can reach G1: no other number has a path through it. So G1 is 41.",
      set: [[6,41]] },
    // 24
    { hint: "39 must be next to 38 at E3 and at most 2 steps from 41 at G1. Only F3 is.",
      set: [[23,39]] },
    // 25
    { hint: "40 sits between 39 and 41. Only G2 touches both.",
      set: [[15,40]] },
    // 26
    { hint: "Only 66 can reach G4: no other number has a path through it. So G4 is 66.",
      set: [[33,66]] },
    // 27
    { hint: "67 sits between 66 and 68. Only F5 touches both.",
      set: [[41,67]] },
    // 28
    { hint: "58 must be at most 2 steps from 56 at G7 and next to 59 at G5. Only G6 is.",
      set: [[51,58]] },
    // 29
    { hint: "48 must be next to 47 at H5 and at most 3 steps from 51 at H9. Only I6 is.",
      set: [[53,48]] },
    // 30
    { hint: "Only 17 can reach A9: no other number has a path through it. So A9 is 17.",
      set: [[72,17]] },
    // 31
    { hint: "Only 14 can reach A7: no other number has a path through it. So A7 is 14.",
      set: [[54,14]] },
    // 32
    { hint: "13 must be at most 4 steps from 9 at F6 and next to 14 at A7. Only B8 is.",
      set: [[64,13]] },
    // 33
    { hint: "16 sits between 15 and 17. Only A8 touches both.",
      set: [[63,16]] },
    // 34
    { hint: "19 must be next to 18 at B9 and at most 3 steps from 22 at D5. Only C8 is.",
      set: [[65,19]] },
    // 35
    { hint: "3 must be next to 2 at C9 and at most 3 steps from 6 at E8. Only D9 is.",
      set: [[75,3]] },
    // 36
    { hint: "4 must be next to 3 at D9 and at most 2 steps from 6 at E8. Only E9 is.",
      set: [[76,4]] },
    // 37
    { hint: "12 must be at most 3 steps from 9 at F6 and next to 13 at B8. Only C7 is.",
      set: [[56,12]] },
    // 38
    { hint: "20 must be next to 19 at C8 and at most 2 steps from 22 at D5. Only D7 is.",
      set: [[57,20]] },
    // 39
    { hint: "11 must be at most 2 steps from 9 at F6 and next to 12 at C7. Only D6 is.",
      set: [[48,11]] },
    // 40
    { hint: "21 sits between 20 and 22. Only C6 touches both.",
      set: [[47,21]] },
    // 41
    { hint: "The numbers between 68 and 72 must form one path. 69 fits only in E5.",
      set: [[40,69]] },
    // 42
    { hint: "10 sits between 9 and 11. Only E7 touches both.",
      set: [[58,10]] },
    // 43
    { hint: "8 must be at most 2 steps from 6 at E8 and next to 9 at F6. Only F7 is.",
      set: [[59,8]] },
    // 44
    { hint: "7 sits between 6 and 8. Only F8 touches both.",
      set: [[68,7]] },
    // 45
    { hint: "5 sits between 4 and 6. Only F9 touches both.",
      set: [[77,5]] },
    // 46
    { hint: "57 sits between 56 and 58. Only H7 touches both.",
      set: [[61,57]] },
    // 47
    { hint: "49 must be next to 48 at I6 and at most 2 steps from 51 at H9. Only I7 is.",
      set: [[62,49]] },
    // 48
    { hint: "50 sits between 49 and 51. Only I8 touches both.",
      set: [[71,50]] },
    // 49
    { hint: "55 must be at most 2 steps from 53 at H8 and next to 56 at G7. Only G8 is.",
      set: [[69,55]] },
    // 50
    { hint: "54 sits between 53 and 55. Only G9 touches both.",
      set: [[78,54]] },
    // 51
    { hint: "52 sits between 51 and 53. Only I9 touches both.",
      set: [[80,52]] },
    // 52
    { hint: "71 must be at most 2 steps from 69 at E5 and next to 72 at D4. Only E4 is.",
      set: [[31,71]] },
    // 53
    { hint: "70 sits between 69 and 71. Only F4 touches both.",
      set: [[32,70]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
