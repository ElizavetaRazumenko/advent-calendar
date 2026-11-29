import type { ComponentType } from "react";
import { DayEight } from "./components/day-eight/DayEight";
import { DayEleven } from "./components/day-eleven/DayEleven";
import { DayFifteen } from "./components/day-fifteen/DayFifteen";
import { DayFive } from "./components/day-five/DayFive";
import { DayFour } from "./components/day-four/DayFour";
import { DayFourteen } from "./components/day-fourteen/DayFourteen";
import { DayNine } from "./components/day-nine/DayNine";
import { DayOne } from "./components/day-one/DayOne";
import { DaySeven } from "./components/day-seven/DaySeven";
import { DaySix } from "./components/day-six/DaySix";
import { DayTen } from "./components/day-ten/DayTen";
import { DayThirteen } from "./components/day-thirteen/DayThirteen";
import { DayThree } from "./components/day-three/DayThree";
import { DayTwelve } from "./components/day-twelve/DayTwelve";
import { DayTwo } from "./components/day-two/DayTwo";
import type { AdventDay } from "src/types/main";

export const GIFT_DAY_VIEWS: Partial<Record<number, ComponentType<{ day: AdventDay }>>> = {
  1: DayOne,
  2: DayTwo,
  3: DayThree,
  4: DayFour,
  5: DayFive,
  6: DaySix,
  7: DaySeven,
  8: DayEight,
  9: DayNine,
  10: DayTen,
  11: DayEleven,
  12: DayTwelve,
  13: DayThirteen,
  14: DayFourteen,
  15: DayFifteen,
}