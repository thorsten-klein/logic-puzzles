// Numbrix, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('numbrix', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibnVtYnJpeCIsImQiOnsiciI6OSwiYyI6OSwiZyI6IjAsMCwwLDAsMCwxMCwwLDAsMCwwLDAsMCw1LDIyLDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCw2NywwLDAsMCwwLDE4LDAsMCwwLDY4LDAsMCwwLDAsMCwwLDAsMCwwLDMwLDAsMjYsMCwwLDgxLDAsMCwwLDAsMCwwLDAsNzksMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsNDgsMCJ9fQ',
  steps: [
    // 1
    { hint: "23 must be next to 22 at E2 and at most 3 steps from 26 at E6. Only E3 is.",
      set: [[22,23]] },
    // 2
    { hint: "21 must be at most 3 steps from 18 at G4 and next to 22 at E2. Only F2 is.",
      set: [[14,21]] },
    // 3
    { hint: "24 must be next to 23 at E3 and at most 2 steps from 26 at E6. Only E4 is.",
      set: [[31,24]] },
    // 4
    { hint: "25 sits between 24 and 26. Only E5 touches both.",
      set: [[40,25]] },
    // 5
    { hint: "The numbers between 5 and 10 must form one path. 8 fits only in D1.",
      set: [[3,8]] },
    // 6
    { hint: "9 sits between 8 and 10. Only E1 touches both.",
      set: [[4,9]] },
    // 7
    { hint: "7 must be at most 2 steps from 5 at D2 and next to 8 at D1. Only C1 is.",
      set: [[2,7]] },
    // 8
    { hint: "6 sits between 5 and 7. Only C2 touches both.",
      set: [[11,6]] },
    // 9
    { hint: "4 must be at most 3 steps from 1 at C3 and next to 5 at D2. Only D3 is.",
      set: [[21,4]] },
    // 10
    { hint: "3 must be at most 2 steps from 1 at C3 and next to 4 at D3. Only D4 is.",
      set: [[30,3]] },
    // 11
    { hint: "2 sits between 1 and 3. Only C4 touches both.",
      set: [[29,2]] },
    // 12
    { hint: "11 must be next to 10 at F1 and at most 7 steps from 18 at G4. Only G1 is.",
      set: [[6,11]] },
    // 13
    { hint: "Only 63 can reach A1: no other number has a path through it. So A1 is 63.",
      set: [[0,63]] },
    // 14
    { hint: "58 must be at most 10 steps from 48 at H9 and at most 5 steps from 63 at A1. Only A6 is.",
      set: [[45,58]] },
    // 15
    { hint: "59 must be next to 58 at A6 and at most 4 steps from 63 at A1. Only A5 is.",
      set: [[36,59]] },
    // 16
    { hint: "60 must be next to 59 at A5 and at most 3 steps from 63 at A1. Only A4 is.",
      set: [[27,60]] },
    // 17
    { hint: "61 must be next to 60 at A4 and at most 2 steps from 63 at A1. Only A3 is.",
      set: [[18,61]] },
    // 18
    { hint: "62 sits between 61 and 63. Only A2 touches both.",
      set: [[9,62]] },
    // 19
    { hint: "64 must be next to 63 at A1 and at most 3 steps from 67 at B4. Only B1 is.",
      set: [[1,64]] },
    // 20
    { hint: "65 must be next to 64 at B1 and at most 2 steps from 67 at B4. Only B2 is.",
      set: [[10,65]] },
    // 21
    { hint: "66 sits between 65 and 67. Only B3 touches both.",
      set: [[19,66]] },
    // 22
    { hint: "Only 13 can reach I1: no other number has a path through it. So I1 is 13.",
      set: [[8,13]] },
    // 23
    { hint: "12 sits between 11 and 13. Only H1 touches both.",
      set: [[7,12]] },
    // 24
    { hint: "14 must be next to 13 at I1 and at most 4 steps from 18 at G4. Only I2 is.",
      set: [[17,14]] },
    // 25
    { hint: "Only 15 can reach H2: no other number has a path through it. So H2 is 15.",
      set: [[16,15]] },
    // 26
    { hint: "Only 41 can reach I3: no other number has a path through it. So I3 is 41.",
      set: [[26,41]] },
    // 27
    { hint: "45 must be at most 4 steps from 41 at I3 and at most 3 steps from 48 at H9. Only I7 is.",
      set: [[62,45]] },
    // 28
    { hint: "42 must be next to 41 at I3 and at most 3 steps from 45 at I7. Only I4 is.",
      set: [[35,42]] },
    // 29
    { hint: "40 must be at most 10 steps from 30 at C6 and next to 41 at I3. Only H3 is.",
      set: [[25,40]] },
    // 30
    { hint: "16 must be next to 15 at H2 and at most 2 steps from 18 at G4. Only G2 is.",
      set: [[15,16]] },
    // 31
    { hint: "17 sits between 16 and 18. Only G3 touches both.",
      set: [[24,17]] },
    // 32
    { hint: "19 must be next to 18 at G4 and at most 2 steps from 21 at F2. Only F4 is.",
      set: [[32,19]] },
    // 33
    { hint: "20 sits between 19 and 21. Only F3 touches both.",
      set: [[23,20]] },
    // 34
    { hint: "39 must be at most 9 steps from 30 at C6 and next to 40 at H3. Only H4 is.",
      set: [[34,39]] },
    // 35
    { hint: "38 must be at most 8 steps from 30 at C6 and next to 39 at H4. Only H5 is.",
      set: [[43,38]] },
    // 36
    { hint: "43 must be next to 42 at I4 and at most 2 steps from 45 at I7. Only I5 is.",
      set: [[44,43]] },
    // 37
    { hint: "37 must be at most 7 steps from 30 at C6 and next to 38 at H5. Only G5 is.",
      set: [[42,37]] },
    // 38
    { hint: "44 sits between 43 and 45. Only I6 touches both.",
      set: [[53,44]] },
    // 39
    { hint: "The numbers between 30 and 37 must form one path. 32 fits only in D7.",
      set: [[57,32]] },
    // 40
    { hint: "35 must be at most 3 steps from 32 at D7 and at most 2 steps from 37 at G5. Only F6 is.",
      set: [[50,35]] },
    // 41
    { hint: "34 must be at most 2 steps from 32 at D7 and next to 35 at F6. Only F7 is.",
      set: [[59,34]] },
    // 42
    { hint: "33 sits between 32 and 34. Only E7 touches both.",
      set: [[58,33]] },
    // 43
    { hint: "27 must be next to 26 at E6 and at most 3 steps from 30 at C6. Only D6 is.",
      set: [[48,27]] },
    // 44
    { hint: "28 must be next to 27 at D6 and at most 2 steps from 30 at C6. Only D5 is.",
      set: [[39,28]] },
    // 45
    { hint: "29 sits between 28 and 30. Only C5 touches both.",
      set: [[38,29]] },
    // 46
    { hint: "31 sits between 30 and 32. Only C7 touches both.",
      set: [[56,31]] },
    // 47
    { hint: "69 must be next to 68 at B5 and at most 10 steps from 79 at G7. Only B6 is.",
      set: [[46,69]] },
    // 48
    { hint: "57 must be at most 9 steps from 48 at H9 and next to 58 at A6. Only A7 is.",
      set: [[54,57]] },
    // 49
    { hint: "70 must be next to 69 at B6 and at most 9 steps from 79 at G7. Only B7 is.",
      set: [[55,70]] },
    // 50
    { hint: "56 must be at most 8 steps from 48 at H9 and next to 57 at A7. Only A8 is.",
      set: [[63,56]] },
    // 51
    { hint: "71 must be next to 70 at B7 and at most 8 steps from 79 at G7. Only B8 is.",
      set: [[64,71]] },
    // 52
    { hint: "55 must be at most 7 steps from 48 at H9 and next to 56 at A8. Only A9 is.",
      set: [[72,55]] },
    // 53
    { hint: "49 must be next to 48 at H9 and at most 6 steps from 55 at A9. Only G9 is.",
      set: [[78,49]] },
    // 54
    { hint: "50 must be next to 49 at G9 and at most 5 steps from 55 at A9. Only F9 is.",
      set: [[77,50]] },
    // 55
    { hint: "51 must be next to 50 at F9 and at most 4 steps from 55 at A9. Only E9 is.",
      set: [[76,51]] },
    // 56
    { hint: "52 must be next to 51 at E9 and at most 3 steps from 55 at A9. Only D9 is.",
      set: [[75,52]] },
    // 57
    { hint: "53 must be next to 52 at D9 and at most 2 steps from 55 at A9. Only C9 is.",
      set: [[74,53]] },
    // 58
    { hint: "54 sits between 53 and 55. Only B9 touches both.",
      set: [[73,54]] },
    // 59
    { hint: "72 must be next to 71 at B8 and at most 7 steps from 79 at G7. Only C8 is.",
      set: [[65,72]] },
    // 60
    { hint: "73 must be next to 72 at C8 and at most 6 steps from 79 at G7. Only D8 is.",
      set: [[66,73]] },
    // 61
    { hint: "74 must be next to 73 at D8 and at most 5 steps from 79 at G7. Only E8 is.",
      set: [[67,74]] },
    // 62
    { hint: "75 must be next to 74 at E8 and at most 4 steps from 79 at G7. Only F8 is.",
      set: [[68,75]] },
    // 63
    { hint: "76 must be next to 75 at F8 and at most 3 steps from 79 at G7. Only G8 is.",
      set: [[69,76]] },
    // 64
    { hint: "77 must be next to 76 at G8 and at most 2 steps from 79 at G7. Only H8 is.",
      set: [[70,77]] },
    // 65
    { hint: "47 must be at most 2 steps from 45 at I7 and next to 48 at H9. Only I9 is.",
      set: [[80,47]] },
    // 66
    { hint: "46 sits between 45 and 47. Only I8 touches both.",
      set: [[71,46]] },
    // 67
    { hint: "78 sits between 77 and 79. Only H7 touches both.",
      set: [[61,78]] },
    // 68
    { hint: "80 sits between 79 and 81. Only G6 touches both.",
      set: [[51,80]] },
    // 69
    { hint: "36 sits between 35 and 37. Only F5 touches both.",
      set: [[41,36]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
