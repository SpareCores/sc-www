import { CanMatchFn } from "@angular/router";
import specialServerLists from "./special-lists.js";

export const specialListGuard: CanMatchFn = (route, segments) => {
  const id = segments[1]?.path;
  return specialServerLists.some((list: { id: string }) => list.id === id);
};
