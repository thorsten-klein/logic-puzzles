// Heyawake, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAwMDAwMTAyMDIwMzAzMDMwNDA0MDAwMDAxMDIwMjAzMDMwMzA0MDQwMDAwMDUwMjAyMDMwMzAzMDYwNzA4MDgwNTA5MDkwMzAzMDMwNjA3MDgwODA1MDkwOTBhMGEwYTBiMGMwZDBlMDUwZjBmMGcwaDBoMGIwYzBkMGUwaTBmMGYwZzBoMGgwajBqMGQwZTBpMGYwZjBrMGswazBqMGowZDBlMGkwbDBsMGwwbTBtMGowajBuMG8waTBsMGwwbDBtMG0wcDBxIiwibiI6IjEsLTEsMiwzLDIsMSwtMSwtMSwtMSwtMSwyLC0xLDEsMiwxLC0xLC0xLC0xLC0xLC0xLC0xLDIsLTEsMCwtMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[90,2]] },
    // 2
    { hint: "Suppose F5 is a white cell.\nThen G5 and H5 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nThen G4 and H4 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken at G5 and H5: Shaded cells may not touch by a side.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[45,1]] },
    // 3
    { hint: "Shaded cells may not touch by a side.",
      set: [[35,2]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[44,2]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[46,2]] },
    // 6
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[47,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[48,2]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[57,2]] },
    // 11
    { hint: "Suppose I1 is a shaded cell.\nThen H1, J1 and I2 are white cells, since shaded cells may not touch by a side.\nThen J2 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen J3 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be a white cell.",
      set: [[8,2]] },
    // 12
    { hint: "Suppose I2 is a white cell.\nThen J1 and J2 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nNow a rule is broken at J1 and J2: Shaded cells may not touch by a side.\nThat is not possible, so I2 must be a shaded cell.",
      set: [[18,1]] },
    // 13
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[19,2]] },
    // 15
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[9,1]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose H1 is a shaded cell.\nThen G1 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 18
    { hint: "Suppose J3 is a shaded cell.\nThen J4 is a white cell, since shaded cells may not touch by a side.\nThen I4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J3 must be a white cell.",
      set: [[29,2]] },
    // 19
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[27,1]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 21
    { hint: "Suppose I4 is a shaded cell.\nThen J4 is a white cell, since shaded cells may not touch by a side.\nThen J5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen J6 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen I6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen I7 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I4 must be a white cell.",
      set: [[38,2]] },
    // 22
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[39,1]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[49,2]] },
    // 24
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[59,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[58,2]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[69,2]] },
    // 27
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[56,1]] },
    // 28
    { hint: "Shaded cells may not touch by a side.",
      set: [[66,2]] },
    // 29
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[68,1]] },
    // 30
    { hint: "Shaded cells may not touch by a side.",
      set: [[67,2]] },
    // 31
    { hint: "Shaded cells may not touch by a side.",
      set: [[78,2]] },
    // 32
    { hint: "Suppose G4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[36,2]] },
    // 33
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[34,1]] },
    // 34
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 35
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 36
    { hint: "Suppose J8 is a shaded cell.\nThen J9 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J8 must be a white cell.",
      set: [[79,2]] },
    // 37
    { hint: "Suppose E6 is a shaded cell.\nThen D6 and E7 are white cells, since shaded cells may not touch by a side.\nThen F7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F8 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[54,2]] },
    // 38
    { hint: "Suppose D10 is a shaded cell.\nThen D9, C10 and E10 are white cells, since shaded cells may not touch by a side.\nThen B10 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B9 is a white cell, since shaded cells may not touch by a side.\nThen C9 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C8 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D10 must be a white cell.",
      set: [[93,2]] },
    // 39
    { hint: "Suppose H10 is a shaded cell.\nThen H9, G10 and I10 are white cells, since shaded cells may not touch by a side.\nThen H8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen G8 is a white cell, since shaded cells may not touch by a side.\nThen G9 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F9 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H10 must be a white cell.",
      set: [[97,2]] },
    // 40
    { hint: "Suppose J9 is a shaded cell.\nThen I9 and J10 are white cells, since shaded cells may not touch by a side.\nThen I10 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so J9 must be a white cell.",
      set: [[89,2]] },
    // 41
    { hint: "Suppose I9 is a shaded cell.\nThen H9 and I10 are white cells, since shaded cells may not touch by a side.\nThen J10 and H8 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen G8 is a white cell, since shaded cells may not touch by a side.\nThen G9 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F9 and G10 are white cells, since shaded cells may not touch by a side.\nThen F10 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E10 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a white cell.",
      set: [[88,2]] },
    // 42
    { hint: "Suppose C3 is a shaded cell.\nThen C4, C5 and C6 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen C2, B3 and D3 are white cells, since shaded cells may not touch by a side.\nThen B4 and D6 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A4, B5, D5 and D7 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken at B5, C5 and D5: A straight white line may not cross two room borders. This cell must be shaded to break it.\nThat is not possible, so C3 must be a white cell.",
      set: [[22,2]] },
    // 43
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells may not touch by a side.\nThen C4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5 and C6 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D5 and D7 are white cells, since shaded cells may not touch by a side.\nThen B5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B6 is a white cell, since shaded cells may not touch by a side.\nThen A6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A7 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[30,2]] },
    // 44
    { hint: "Suppose B6 is a shaded cell.\nThen B7, B8 and B9 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen B5, A6 and C6 are white cells, since shaded cells may not touch by a side.\nThen D6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D5 and D7 are white cells, since shaded cells may not touch by a side.\nThen C5 and C7 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C4 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen C8 is a white cell, since shaded cells may not touch by a side.\nThen B4, A8 and D8 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B3, A7, A9, E8 and D9 are white cells, since shaded cells may not touch by a side.\nThen D3 and C9 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at A6, A7, A8 and A9: This room already has its 2 shaded cells. The rest stay white.\nThat is not possible, so B6 must be a white cell.",
      set: [[51,2]] },
    // 45
    { hint: "Suppose A7 is a shaded cell.\nThen A6, B7 and A8 are white cells, since shaded cells may not touch by a side.\nThen C6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C4 and C5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen A9 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen D6, C7 and B9 are white cells, since shaded cells may not touch by a side.\nThen B4 and D7 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B8 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen B3, B5, E7, D8 and C8 are white cells, since shaded cells may not touch by a side.\nThen D3, D5 and F7 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D2 and F8 are white cells, since shaded cells may not touch by a side.\nThen E8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E9 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[60,2]] },
    // 46
    { hint: "Suppose A6 is a white cell.\nThen A8 and A9 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nThen B8 is a white cell, since shaded cells may not touch by a side.\nNow a rule is broken at A8 and A9: Shaded cells may not touch by a side.\nThat is not possible, so A6 must be a shaded cell.",
      set: [[50,1]] },
    // 47
    { hint: "Shaded cells may not touch by a side.",
      set: [[40,2]] },
    // 48
    { hint: "Suppose B9 is a shaded cell.\nThen B7 and B8 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen A9, C9 and B10 are white cells, since shaded cells may not touch by a side.\nThen C7 and C10 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A8 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen C6, D7 and C8 are white cells, since shaded cells may not touch by a side.\nThen D6 and D8 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D5, E8 and D9 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be a white cell.",
      set: [[81,2]] },
    // 49
    { hint: "Suppose A8 is a shaded cell.\nThen A9 is a white cell, since this room already has its 2 shaded cells. The rest stay white.\nThen B8 is a white cell, since shaded cells may not touch by a side.\nThen C9 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B7 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen C7, C8, D9 and C10 are white cells, since shaded cells may not touch by a side.\nThen D8 and B10 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D7 and E8 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[70,2]] },
    // 50
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[80,1]] },
    // 51
    { hint: "Suppose B10 is a shaded cell.\nThen C10 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B10 must be a white cell.",
      set: [[91,2]] },
    // 52
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[92,1]] },
    // 53
    { hint: "Shaded cells may not touch by a side.",
      set: [[82,2]] },
    // 54
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[83,1]] },
    // 55
    { hint: "Shaded cells may not touch by a side.",
      set: [[73,2]] },
    // 56
    { hint: "Shaded cells may not touch by a side.",
      set: [[84,2]] },
    // 57
    { hint: "Suppose E10 is a shaded cell.\nThen F9 and F10 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E10 must be a white cell.",
      set: [[94,2]] },
    // 58
    { hint: "Suppose B7 is a shaded cell.\nThen B8 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen C7 is a white cell, since shaded cells may not touch by a side.\nThen C8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[61,2]] },
    // 59
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[71,1]] },
    // 60
    { hint: "Shaded cells may not touch by a side.",
      set: [[72,2]] },
    // 61
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[62,1]] },
    // 62
    { hint: "Shaded cells may not touch by a side.",
      set: [[52,2]] },
    // 63
    { hint: "Shaded cells may not touch by a side.",
      set: [[63,2]] },
    // 64
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[53,1]] },
    // 65
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 66
    { hint: "Suppose G8 is a white cell.\nThen G9 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F9, H9 and G10 are white cells, since shaded cells may not touch by a side.\nThen H8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F10 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G8 must be a shaded cell.",
      set: [[76,1]] },
    // 67
    { hint: "Shaded cells may not touch by a side.",
      set: [[75,2]] },
    // 68
    { hint: "Shaded cells may not touch by a side.",
      set: [[77,2]] },
    // 69
    { hint: "Shaded cells may not touch by a side.",
      set: [[86,2]] },
    // 70
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[74,1]] },
    // 71
    { hint: "Shaded cells may not touch by a side.",
      set: [[64,2]] },
    // 72
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[65,1]] },
    // 73
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[87,1]] },
    // 74
    { hint: "Suppose F9 is a shaded cell.\nThen F10 is a white cell, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F9 must be a white cell.",
      set: [[85,2]] },
    // 75
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[95,1]] },
    // 76
    { hint: "Shaded cells may not touch by a side.",
      set: [[96,2]] },
    // 77
    { hint: "Suppose I10 is a shaded cell.\nThen J10 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I10 must be a white cell.",
      set: [[98,2]] },
    // 78
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[99,1]] },
    // 79
    { hint: "Suppose B1 is a shaded cell.\nThen A1, A2, B2, A3 and B3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen C1 is a white cell, since shaded cells may not touch by a side.\nThen D3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D2 is a white cell, since shaded cells may not touch by a side.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 80
    { hint: "Suppose A1 is a shaded cell.\nThen A2, B2, A3 and B3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D2 is a white cell, since shaded cells may not touch by a side.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C1 is a white cell, since shaded cells may not touch by a side.\nThen D1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E1 and E2 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 81
    { hint: "Suppose A2 is a shaded cell.\nThen B2, A3 and B3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D2 is a white cell, since shaded cells may not touch by a side.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C1 is a white cell, since shaded cells may not touch by a side.\nThen D1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E1 and E2 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[10,2]] },
    // 82
    { hint: "Suppose A3 is a shaded cell.\nThen B2 and B3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D2 is a white cell, since shaded cells may not touch by a side.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C1 is a white cell, since shaded cells may not touch by a side.\nThen D1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E1 and E2 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[20,2]] },
    // 83
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2 and D2 are white cells, since shaded cells may not touch by a side.\nThen D1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B3 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen E1 and B4 are white cells, since shaded cells may not touch by a side.\nThen C4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen B5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[12,2]] },
    // 84
    { hint: "Suppose B2 is a white cell.\nThen B3 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen B4 is a white cell, since shaded cells may not touch by a side.\nThen D2 and C4 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen D1, E2 and D3 are white cells, since shaded cells may not touch by a side.\nThen C1, F3 and B5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E1 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen F1 and F2 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[11,1]] },
    // 85
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[21,2]] },
    // 86
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[23,1]] },
    // 87
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 88
    { hint: "Suppose B4 is a white cell.\nThen C4 and B5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[31,1]] },
    // 89
    { hint: "Shaded cells may not touch by a side.",
      set: [[32,2]] },
    // 90
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[42,1]] },
    // 91
    { hint: "Shaded cells may not touch by a side.",
      set: [[41,2]] },
    // 92
    { hint: "Suppose F3 is a shaded cell.\nThen F2 is a white cell, since shaded cells may not touch by a side.\nThen E2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D1 and E1 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen C1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[25,2]] },
    // 93
    { hint: "Suppose E1 is a shaded cell.\nThen D1 and E2 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen F1 is a white cell, since shaded cells may not touch by a side.\nThen C1 and F2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen G2 is a white cell, since shaded cells may not touch by a side.\nThen G1 is a shaded cell, since this room needs 3 shaded cells, and only these cells are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 94
    { hint: "Suppose F1 is a shaded cell.\nThen G1 and F2 are white cells, since shaded cells may not touch by a side.\nThen E2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D1 is a white cell, since this room already has its 2 shaded cells. The rest stay white.\nThen G2 is a shaded cell, since this room needs 3 shaded cells, and only these cells are left.\nThen C1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 95
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[6,1]] },
    // 96
    { hint: "Shaded cells may not touch by a side.",
      set: [[16,2]] },
    // 97
    { hint: "This room needs 3 shaded cells, and only these cells are left.",
      set: [[15,1]] },
    // 98
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 99
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
