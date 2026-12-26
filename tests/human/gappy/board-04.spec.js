// Gappy, board 04 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gappy', 4, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoiZ2FwcHkiLCJkIjp7Im4iOjExLCJjIjoiLTEsLTEsLTEsMSwtMSwtMSwtMSw4LC0xLDUsNCw4LDMsLTEsLTEsNCwtMSw1LC0xLC0xLC0xLDQifX0',
  steps: [
    // 1
    { hint: "The gap of 8 in column 8 can not use these cells.",
      set: [[29,2],[40,2],[51,2],[62,2],[73,2],[84,2],[95,2]] },
    // 2
    { hint: "The gap of 5 in column 10 can not use these cells.",
      set: [[64,2]] },
    // 3
    { hint: "The gap of 8 in row 1 can not use these cells.",
      set: [[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2]] },
    // 4
    { hint: "The gap of 8 in column 8 only fits with these cells shaded.",
      set: [[18,1],[117,1]] },
    // 5
    { hint: "Column 8 already has its two shaded cells.",
      set: [[106,2]] },
    // 6
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[17,2]] },
    // 7
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[19,2]] },
    // 8
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[28,2]] },
    // 9
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[30,2]] },
    // 10
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[105,2],[116,2]] },
    // 11
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[107,2],[118,2]] },
    // 12
    { hint: "The gap of 3 in row 2 only fits with these cells shaded.",
      set: [[14,1]] },
    // 13
    { hint: "Row 2 already has its two shaded cells.",
      set: [[11,2],[12,2],[13,2],[15,2],[16,2],[20,2],[21,2]] },
    // 14
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[24,2],[25,2]] },
    // 15
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[26,2]] },
    // 16
    { hint: "The gap of 1 in column 4 only fits with these cells shaded.",
      set: [[36,1]] },
    // 17
    { hint: "Column 4 already has its two shaded cells.",
      set: [[47,2],[58,2],[69,2],[80,2],[91,2],[102,2],[113,2]] },
    // 18
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[35,2]] },
    // 19
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[37,2]] },
    // 20
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[46,2]] },
    // 21
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[48,2]] },
    // 22
    { hint: "The gap of 5 in column 10 can not use these cells.",
      set: [[86,2]] },
    // 23
    { hint: "The gap of 4 in column 11 can not use these cells.",
      set: [[76,2]] },
    // 24
    { hint: "The gap of 4 in row 5 can not use these cells.",
      set: [[52,2],[53,2]] },
    // 25
    { hint: "The gap of 5 in column 10 can not use these cells.",
      set: [[119,2]] },
    // 26
    { hint: "The gap of 5 in row 7 can not use these cells.",
      set: [[67,2],[70,2],[71,2],[75,2]] },
    // 27
    { hint: "The gap of 5 in column 10 can not use these cells.",
      set: [[9,2]] },
    // 28
    { hint: "The gap of 8 in row 1 only fits with these cells shaded.",
      set: [[1,1],[10,1]] },
    // 29
    { hint: "Row 1 already has its two shaded cells.",
      set: [[0,2]] },
    // 30
    { hint: "The gap of 4 in column 11 only fits with these cells shaded.",
      set: [[65,1]] },
    // 31
    { hint: "Column 11 already has its two shaded cells.",
      set: [[32,2],[43,2],[54,2],[87,2],[98,2],[109,2],[120,2]] },
    // 32
    { hint: "The gap of 4 in row 11 only fits with these cells shaded.",
      set: [[112,1]] },
    // 33
    { hint: "Row 11 already has its two shaded cells.",
      set: [[110,2],[111,2],[114,2],[115,2]] },
    // 34
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[100,2],[101,2]] },
    // 35
    { hint: "Suppose A4 is a shaded cell.\nThen B4, A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So A4 is a white cell.",
      set: [[33,2]] },
    // 36
    { hint: "Suppose B4 is a shaded cell.\nThen A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So B4 is a white cell.",
      set: [[34,2]] },
    // 37
    { hint: "Suppose F4 is a shaded cell.\nThen G4, F5 and G5 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So F4 is a white cell.",
      set: [[38,2]] },
    // 38
    { hint: "Suppose G4 is a shaded cell.\nThen F5 and G5 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So G4 is a white cell.",
      set: [[39,2]] },
    // 39
    { hint: "Suppose J3 is a shaded cell.\nThen I4 and J4 are white cells, since shaded cells never touch, not even at a corner.\nNow a rule is broken at A4, B4, C4, D4, E4, F4, G4, H4, I4, J4 and K4: Row 4 needs two shaded cells, and only these are left. So J3 is a white cell.",
      set: [[31,2]] },
    // 40
    { hint: "The gap of 5 in column 10 only fits with these cells shaded.",
      set: [[42,1],[108,1]] },
    // 41
    { hint: "Column 10 already has its two shaded cells.",
      set: [[97,2]] },
    // 42
    { hint: "Row 4 already has its two shaded cells.",
      set: [[41,2]] },
    // 43
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[96,2]] },
    // 44
    { hint: "Suppose F3 is a white cell.\nThen A3 and B3 are shaded cells, since row 3 needs two shaded cells, and only these are left.\nNow a rule is broken at A3 and B3: Shaded cells never touch, not even at a corner. So F3 is a shaded cell.",
      set: [[27,1]] },
    // 45
    { hint: "Suppose A6 is a shaded cell.\nThen A5, B5 and B6 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So A6 is a white cell.",
      set: [[55,2]] },
    // 46
    { hint: "Suppose B6 is a shaded cell.\nThen A5 and B5 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So B6 is a white cell.",
      set: [[56,2]] },
    // 47
    { hint: "Suppose F6 is a shaded cell.\nThen F5, G5 and G6 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So F6 is a white cell.",
      set: [[60,2]] },
    // 48
    { hint: "Suppose G6 is a shaded cell.\nThen F5 and G5 are white cells, since shaded cells never touch, not even at a corner.\nNow the gap of 4 does not fit into row 5. So G6 is a white cell.",
      set: [[61,2]] },
    // 49
    { hint: "Suppose I6 is a white cell.\nThen I7 and I8 are shaded cells, since column 9 needs two shaded cells, and only these are left.\nNow a rule is broken at I7 and I8: Shaded cells never touch, not even at a corner. So I6 is a shaded cell.",
      set: [[63,1]] },
    // 50
    { hint: "Row 6 already has its two shaded cells.",
      set: [[57,2],[59,2]] },
    // 51
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[74,2]] },
    // 52
    { hint: "Column 9 needs two shaded cells, and only these are left.",
      set: [[85,1]] },
    // 53
    { hint: "The gap of 5 in row 7 only fits with these cells shaded.",
      set: [[66,1],[72,1]] },
    // 54
    { hint: "Row 7 already has its two shaded cells.",
      set: [[68,2]] },
    // 55
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[77,2],[78,2]] },
    // 56
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[82,2],[83,2]] },
    // 57
    { hint: "Suppose E8 is a white cell.\nThen E9 and E10 are shaded cells, since column 5 needs two shaded cells, and only these are left.\nNow a rule is broken at E9 and E10: Shaded cells never touch, not even at a corner. So E8 is a shaded cell.",
      set: [[81,1]] },
    // 58
    { hint: "Row 8 already has its two shaded cells.",
      set: [[79,2]] },
    // 59
    { hint: "Column 3 needs two shaded cells, and only these are left.",
      set: [[90,1]] },
    // 60
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[89,2]] },
    // 61
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[92,2]] },
    // 62
    { hint: "Column 5 needs two shaded cells, and only these are left.",
      set: [[103,1]] },
    // 63
    { hint: "Row 10 already has its two shaded cells.",
      set: [[99,2],[104,2]] },
    // 64
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[93,2]] },
    // 65
    { hint: "Column 6 needs two shaded cells, and only these are left.",
      set: [[49,1]] },
    // 66
    { hint: "Shaded cells never touch, not even at a corner.",
      set: [[50,2]] },
    // 67
    { hint: "Column 7 needs two shaded cells, and only these are left.",
      set: [[94,1]] },
    // 68
    { hint: "Row 9 already has its two shaded cells.",
      set: [[88,2]] },
    // 69
    { hint: "The gap of 4 in row 5 only fits with these cells shaded.",
      set: [[44,1]] },
    // 70
    { hint: "Column 1 already has its two shaded cells.",
      set: [[22,2]] },
    // 71
    { hint: "Row 3 needs two shaded cells, and only these are left.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
