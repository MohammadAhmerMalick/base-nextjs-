import { createStore } from "zustand/vanilla"

import {
  counterSlice,
  type CounterSlice,
  defaultCounterState,
} from "@/frontend/store/slices/counterSlice"

export type AppStore = CounterSlice

const defaultState = {
  ...defaultCounterState,
}

export const createAppStore = (initState = defaultState) => {
  return createStore<AppStore>()((set, get, store) => ({
    ...initState,
    ...counterSlice(set, get, store),
  }))
}
