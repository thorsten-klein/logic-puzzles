// Line Segment, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('line-segment', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGluZS1zZWdtZW50IiwiZCI6eyJuIjo3LCJnIjoiMDAwMDAwMDMwMzAwMDAwMDAwMDIwMDAwMDAwMDAwMDAzMDAwMDEwMDAwMDIwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Every segment that can still cover A2 runs diagonal (\\).",
      set: [[7,3]] },
    // 2
    { hint: "Every segment that can still cover F3 runs down.",
      set: [[19,2]] },
    // 3
    { hint: "Every segment that can still cover C6 runs across.",
      set: [[37,1]] },
    // 4
    { hint: "Every segment that can still cover B7 runs down.",
      set: [[43,2]] },
    // 5
    { hint: "Suppose B1–B3 is one segment, down. Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose B1–B4 is one segment, down. Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C1–F4 is one segment, diagonal (\\). Then:\nOnly one segment can cover F3: F1–F3, down.\nNow no segment can cover E1.\nSo it is not.\nSuppose C1–A3 is one segment, diagonal (/). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose D1–D3 is one segment, down. Then:\nOnly one segment can cover B1: A1–C1, across.\nOnly one segment can cover C2: C2–A4, diagonal (/).\nNow no segment can cover A2.\nSo it is not.\nSuppose D1–D4 is one segment, down. Then:\nOnly one segment can cover B1: A1–C1, across.\nOnly one segment can cover C2: C2–A4, diagonal (/).\nNow no segment can cover A2.\nSo it is not.\nSuppose D1–B3 is one segment, diagonal (/). Then:\nOnly one segment can cover B1: A1–C1, across.\nNow no segment can cover A2.\nSo it is not.\nSuppose D1–A4 is one segment, diagonal (/). Then:\nOnly one segment can cover B1: A1–C1, across.\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover D1 runs across.",
      set: [[3,1]] },
    // 6
    { hint: "Suppose B1–B3 is one segment, down. Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose B1–B4 is one segment, down. Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C1–A3 is one segment, diagonal (/). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose E1–B4 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose B2–B4 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose E1–C3 is one segment, diagonal (/). Then:\nOnly one segment can cover B2: B2–B5, down.\nNow no segment can cover B7.\nSo it is not.\nSuppose B2–B5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover B2 runs diagonal (\\).",
      set: [[8,3]] },
    // 7
    { hint: "Suppose F1–D3 is one segment, diagonal (/). Then:\nOnly one segment can cover C2: C2–A4, diagonal (/).\nNow no segment can cover A2.\nSo it is not.\nSuppose F1–C4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C2–A4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover C2 runs diagonal (\\).",
      set: [[9,3]] },
    // 8
    { hint: "(1 steps before)\nSuppose E1–E4 is one segment, down. Then:\nOnly one segment can cover C2: B1–D3, diagonal (\\).\nNow no segment can cover C1.\nSo it is not.\nSuppose E1–G3 is one segment, diagonal (\\). Then:\nNow no segment can cover G1.\nSo it is not.\nSuppose E1–C3 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose E1–B4 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose F1–D3 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose F1–C4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose G1–D4 is one segment, diagonal (/). Then:\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose E1–E3 is one segment, down. Then:\nOnly one segment can cover D2: D2–A5, diagonal (/).\nNow no segment can cover A3.\nSo it is not.\nSo every segment that can still cover E1 runs across.",
      set: [[4,1]] },
    // 9
    { hint: "(1 steps before)\nSuppose F1–D3 is one segment, diagonal (/). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose F1–C4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose G1–D4 is one segment, diagonal (/). Then:\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose G1–E3 is one segment, diagonal (/). Then:\nOnly one segment can cover D2: D2–A5, diagonal (/).\nNow no segment can cover A3.\nSo it is not.\nSuppose F1–F4 is one segment, down. Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nNow no segment can cover D1.\nSo it is not.\nSuppose B1–E1 is one segment, across. Then:\nOnly one segment can cover F1: F1–F3, down.\nOnly one segment can cover E2: E2–B5, diagonal (/).\nOnly one segment can cover B3: A3–C3, across.\nNow no segment can cover B7.\nSo it is not.\nSuppose C1–E1 is one segment, across. Then:\nOnly one segment can cover F1: F1–F3, down.\nOnly one segment can cover E2: E2–B5, diagonal (/).\nOnly one segment can cover B3: A3–C3, across.\nNow no segment can cover B7.\nSo it is not.\nSuppose F1–F3 is one segment, down. Then:\nNow no segment can cover E1.\nSo it is not.\nSo every segment that can still cover F1 runs across.",
      set: [[5,1]] },
    // 10
    { hint: "(4 steps before)\nSuppose D2–F4 is one segment, diagonal (\\). Then:\nOnly one segment can cover F2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D2–G5 is one segment, diagonal (\\). Then:\nOnly one segment can cover F2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D2–B4 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose G1–E3 is one segment, diagonal (/). Then:\nOnly one segment can cover D2: D2–A5, diagonal (/).\nNow no segment can cover A3.\nSo it is not.\nSuppose D2–A5 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose E2–E4 is one segment, down. Then:\nOnly one segment can cover C2: B1–D3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose E2–C4 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose E2–B5 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover E2 runs across.",
      set: [[11,1]] },
    // 11
    { hint: "(5 steps before)\nSuppose D2–F4 is one segment, diagonal (\\). Then:\nOnly one segment can cover E2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D2–G5 is one segment, diagonal (\\). Then:\nOnly one segment can cover E2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D2–B4 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose D2–A5 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose F2–F4 is one segment, down. Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nNow no segment can cover E2.\nSo it is not.\nSuppose F2–F5 is one segment, down. Then:\nOnly one segment can cover D2: C1–E3, diagonal (\\).\nNow no segment can cover E2.\nSo it is not.\nSuppose F2–D4 is one segment, diagonal (/). Then:\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSuppose F2–C5 is one segment, diagonal (/). Then:\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover D2.\nSo it is not.\nSo every segment that can still cover F2 runs across.",
      set: [[12,1]] },
    // 12
    { hint: "Suppose D2–D5 is one segment, down. Then:\nOnly one segment can cover A2: A2–C4, diagonal (\\).\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover C2.\nSo it is not.\nSuppose A3–C3 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A3–D3 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B3–D3 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B3–E3 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B3–B5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B3–B6 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover B3 runs diagonal (\\).",
      set: [[15,3]] },
    // 13
    { hint: "(1 steps before)\nSuppose D2–D5 is one segment, down. Then:\nOnly one segment can cover A2: A2–C4, diagonal (\\).\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover C2.\nSo it is not.\nSuppose D2–B4 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose D2–A5 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose C3–E3 is one segment, across. Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose C3–C5 is one segment, down. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose C3–F6 is one segment, diagonal (\\). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose C3–A5 is one segment, diagonal (/). Then:\nNow no segment can cover B2.\nSo it is not.\nSo every segment that can still cover C3 runs diagonal (\\).",
      set: [[16,3]] },
    // 14
    { hint: "(2 steps before)\nSuppose D2–D4 is one segment, down. Then:\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover C2.\nSo it is not.\nSuppose D2–D5 is one segment, down. Then:\nOnly one segment can cover A2: A2–C4, diagonal (\\).\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–D5 is one segment, down. Then:\nOnly one segment can cover A2: A2–C4, diagonal (\\).\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–D6 is one segment, down. Then:\nOnly one segment can cover A2: A2–C4, diagonal (\\).\nOnly one segment can cover B2: A1–C3, diagonal (\\).\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–F5 is one segment, diagonal (\\). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–B5 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose D3–A6 is one segment, diagonal (/). Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover D3 runs diagonal (\\).",
      set: [[17,3]] },
    // 15
    { hint: "Suppose C3–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose C3–F6 is one segment, diagonal (\\). Then:\nNow no segment can cover B2.\nSo it is not.\nSuppose B2–D4 is one segment, diagonal (\\). Then:\nOnly one segment can cover E3: C1–E3, diagonal (\\).\nNow no segment can cover A1.\nSo it is not.\nSuppose A1–C1 is one segment, across. Then:\nOnly one segment can cover B2: B2–E5, diagonal (\\).\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nNow no segment can cover E3.\nSo it is not.\nSuppose A1–D1 is one segment, across. Then:\nOnly one segment can cover E1: E1–G1, across.\nOnly one segment can cover B2: B2–E5, diagonal (\\).\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nNow no segment can cover E3.\nSo it is not.\nSo every segment that can still cover A1 runs diagonal (\\).",
      set: [[0,3]] },
    // 16
    { hint: "Suppose D2–G5 is one segment, diagonal (\\). Then:\nOnly one segment can cover E2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose E3–G5 is one segment, diagonal (\\). Then:\nNow no segment can cover F3.\nSo it is not.\nSo every segment that can still cover G3 runs down.",
      set: [[20,2]] },
    // 17
    { hint: "(1 steps before)\nSuppose C2–F5 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D2–F4 is one segment, diagonal (\\). Then:\nOnly one segment can cover E2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D2–G5 is one segment, diagonal (\\). Then:\nOnly one segment can cover E2: E2–G2, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D3–F5 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose E3–G5 is one segment, diagonal (\\). Then:\nNow no segment can cover F3.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nOnly one segment can cover E5: E5–C7, diagonal (/).\nOnly one segment can cover C6: A6–C6, across.\nNow no segment can cover A7.\nSo it is not.\nOnly one segment can cover F3: F3–F5, down.\nSo every segment that can still cover F4 runs down.",
      set: [[26,2]] },
    // 18
    { hint: "Suppose D3–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover C2.\nSo it is not.\nSo every segment that can still cover G4 runs down.",
      set: [[27,2]] },
    // 19
    { hint: "Suppose C2–F5 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover F3.\nSo it is not.\nSuppose D3–F5 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose D3–G6 is one segment, diagonal (\\). Then:\nOnly one segment can cover B1: B1–D1, across.\nOnly one segment can cover E1: E1–G1, across.\nNow no segment can cover C2.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nOnly one segment can cover E5: E5–C7, diagonal (/).\nOnly one segment can cover C6: A6–C6, across.\nNow no segment can cover A7.\nSo it is not.\nOnly one segment can cover F3: F3–F5, down.\nSo every segment that can still cover F5 runs down.",
      set: [[33,2]] },
    // 20
    { hint: "Suppose A3–D6 is one segment, diagonal (\\). Then:\nOnly one segment can cover E3: C1–E3, diagonal (\\).\nOnly one segment can cover C6: A6–C6, across.\nNow no segment can cover A7.\nSo it is not.\nSuppose A4–C4 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose A4–D4 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSo every segment that can still cover A4 runs down.",
      set: [[21,2]] },
    // 21
    { hint: "Suppose B1–E1 is one segment, across. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose B4–E4 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B1–D3 is one segment, diagonal (\\). Then:\nOnly one segment can cover E4: C4–E4, across.\nNow no segment can cover A2.\nSo it is not.\nSuppose B1–D1 is one segment, across. Then:\nOnly one segment can cover E1: E1–G1, across.\nOnly one segment can cover C2: C2–E4, diagonal (\\).\nOnly one segment can cover E3: E3–C5, diagonal (/).\nOnly one segment can cover B4: B4–B7, down.\nOnly one segment can cover A3: A3–A6, down.\nNow no segment can cover A7.\nSo it is not.\nOnly one segment can cover B1: B1–E4, diagonal (\\).\nSo every segment that can still cover B1 runs diagonal (\\).",
      set: [[1,3]] },
    // 22
    { hint: "Suppose C2–E4 is one segment, diagonal (\\). Then:\nNow no segment can cover B1.\nSo it is not.\nSuppose B4–E4 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B1–D3 is one segment, diagonal (\\). Then:\nOnly one segment can cover E4: C4–E4, across.\nNow no segment can cover A2.\nSo it is not.\nOnly one segment can cover B1: B1–E4, diagonal (\\).\nSo every segment that can still cover E4 runs diagonal (\\).",
      set: [[25,3]] },
    // 23
    { hint: "Suppose C1–E1 is one segment, across. Then:\nNow no segment can cover F1.\nSo it is not.\nSuppose D2–G2 is one segment, across. Then:\nOnly one segment can cover C1: C1–F1, across.\nNow no segment can cover G1.\nSo it is not.\nSuppose E3–B6 is one segment, diagonal (/). Then:\nOnly one segment can cover C1: C1–F1, across.\nOnly one segment can cover D2: D2–F2, across.\nNow no segment can cover B4.\nSo it is not.\nSuppose C1–F1 is one segment, across. Then:\nOnly one segment can cover D2: D2–F2, across.\nOnly one segment can cover E3: E3–C5, diagonal (/).\nOnly one segment can cover B4: B4–B7, down.\nOnly one segment can cover A3: A3–A6, down.\nNow no segment can cover A7.\nSo it is not.\nOnly one segment can cover C1: C1–E3, diagonal (\\).\nSo every segment that can still cover C1 runs diagonal (\\).",
      set: [[2,3]] },
    // 24
    { hint: "Only one segment can cover C1: C1–E3, diagonal (\\).\nSo every segment that can still cover D2 runs diagonal (\\).",
      set: [[10,3]] },
    // 25
    { hint: "Only one segment can cover C1: C1–E3, diagonal (\\).\nSo every segment that can still cover E3 runs diagonal (\\).",
      set: [[18,3]] },
    // 26
    { hint: "Every segment that can still cover G1 runs across.",
      set: [[6,1]] },
    // 27
    { hint: "Only one segment can cover E2: E2–G2, across.\nSo every segment that can still cover G2 runs across.",
      set: [[13,1]] },
    // 28
    { hint: "Suppose A3–D6 is one segment, diagonal (\\). Then:\nOnly one segment can cover C6: A6–C6, across.\nNow no segment can cover A7.\nSo it is not.\nSuppose B4–D4 is one segment, across. Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B4–B6 is one segment, down. Then:\nOnly one segment can cover C5: C5–E7, diagonal (\\).\nNow no segment can cover C6.\nSo it is not.\nSuppose B4–B7 is one segment, down. Then:\nOnly one segment can cover C5: C5–E7, diagonal (\\).\nNow no segment can cover C6.\nSo it is not.\nSo every segment that can still cover B4 runs diagonal (\\).",
      set: [[22,3]] },
    // 29
    { hint: "Every segment that can still cover C4 runs diagonal (\\).",
      set: [[23,3]] },
    // 30
    { hint: "Every segment that can still cover A5 runs down.",
      set: [[28,2]] },
    // 31
    { hint: "Only one segment can cover B7: B5–B7, down.\nSo every segment that can still cover B5 runs down.",
      set: [[29,2]] },
    // 32
    { hint: "Every segment that can still cover C5 runs diagonal (\\).",
      set: [[30,3]] },
    // 33
    { hint: "Every segment that can still cover A6 runs down.",
      set: [[35,2]] },
    // 34
    { hint: "Only one segment can cover B5: B5–B7, down.\nSo every segment that can still cover B6 runs down.",
      set: [[36,2]] },
    // 35
    { hint: "Every segment that can still cover A7 runs down.",
      set: [[42,2]] },
    // 36
    { hint: "Suppose A3–A5 is one segment, down. Then:\nNow no segment can cover A6.\nSo it is not.\nSuppose A3–A6 is one segment, down. Then:\nNow no segment can cover A7.\nSo it is not.\nSo every segment that can still cover A3 runs diagonal (\\).",
      set: [[14,3]] },
    // 37
    { hint: "Suppose B2–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–F6 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nOnly one segment can cover E5: E5–C7, diagonal (/).\nNow no segment can cover C6.\nSo it is not.\nSuppose D4–D6 is one segment, down. Then:\nOnly one segment can cover E5: E5–G7, diagonal (\\).\nNow no segment can cover C6.\nSo it is not.\nSuppose D4–D7 is one segment, down. Then:\nOnly one segment can cover E5: E5–G7, diagonal (\\).\nNow no segment can cover C6.\nSo it is not.\nSo every segment that can still cover D4 runs diagonal (\\).",
      set: [[24,3]] },
    // 38
    { hint: "Suppose B3–D5 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose B3–E6 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C4–E6 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose C4–F7 is one segment, diagonal (\\). Then:\nNow no segment can cover A2.\nSo it is not.\nSuppose D5–D7 is one segment, down. Then:\nNow no segment can cover C6.\nSo it is not.\nSo every segment that can still cover D5 runs diagonal (\\).",
      set: [[31,3]] },
    // 39
    { hint: "Every segment that can still cover D7 runs across.",
      set: [[45,1]] },
    // 40
    { hint: "Every segment that can still cover E6 runs across.",
      set: [[39,1]] },
    // 41
    { hint: "Every segment that can still cover F7 runs across.",
      set: [[47,1]] },
    // 42
    { hint: "Suppose B2–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–F6 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nOnly one segment can cover D4: A1–D4, diagonal (\\).\nOnly one segment can cover E5: E5–C7, diagonal (/).\nNow no segment can cover C6.\nSo it is not.\nSuppose G4–G7 is one segment, down. Then:\nNow no segment can cover G3.\nSo it is not.\nSuppose E5–C7 is one segment, diagonal (/). Then:\nOnly one segment can cover D4: A1–D4, diagonal (\\).\nNow no segment can cover C6.\nSo it is not.\nSo every segment that can still cover E5 runs diagonal (\\).",
      set: [[32,3]] },
    // 43
    { hint: "Every segment that can still cover C7 runs across.",
      set: [[44,1]] },
    // 44
    { hint: "Suppose A3–D6 is one segment, diagonal (\\). Then:\nNow no segment can cover C6.\nSo it is not.\nSo every segment that can still cover D6 runs across.",
      set: [[38,1]] },
    // 45
    { hint: "Suppose G4–G6 is one segment, down. Then:\nNow no segment can cover G3.\nSo it is not.\nSuppose G4–G7 is one segment, down. Then:\nNow no segment can cover G3.\nSo it is not.\nSuppose G5–G7 is one segment, down. Then:\nNow no segment can cover G3.\nSo it is not.\nSuppose G5–E7 is one segment, diagonal (/). Then:\nNow no segment can cover G3.\nSo it is not.\nSo every segment that can still cover G5 runs down.",
      set: [[34,2]] },
    // 46
    { hint: "Every segment that can still cover E7 runs across.",
      set: [[46,1]] },
    // 47
    { hint: "Suppose B2–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–F6 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose F3–F6 is one segment, down. Then:\nOnly one segment can cover D4: A1–D4, diagonal (\\).\nNow no segment can cover E5.\nSo it is not.\nSuppose G4–G7 is one segment, down. Then:\nNow no segment can cover G3.\nSo it is not.\nSuppose G5–G7 is one segment, down. Then:\nNow no segment can cover G3.\nSo it is not.\nSuppose C6–F6 is one segment, across. Then:\nOnly one segment can cover D4: A1–D4, diagonal (\\).\nNow no segment can cover E5.\nSo it is not.\nSo every segment that can still cover F6 runs diagonal (\\).",
      set: [[40,3]] },
    // 48
    { hint: "Every segment that can still cover G6 runs down.",
      set: [[41,2]] },
    // 49
    { hint: "Suppose B2–D4 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose B2–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–E5 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSuppose C3–F6 is one segment, diagonal (\\). Then:\nNow no segment can cover A1.\nSo it is not.\nSo every segment that can still cover G7 runs diagonal (\\).",
      set: [[48,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
