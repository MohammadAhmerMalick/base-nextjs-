import { StateCreator } from "zustand"

import { type AppStore } from "@/frontend/store/index"

export type CounterState = {
  counter: {
    count: number
  }
}

export type CounterActions = {
  setCounter: {
    resetCounter: () => void
    incrementCounter: () => void
    decrementCounter: () => void
    incrementByNumber: (count: CounterState["counter"]["count"]) => void
    decrementByNumber: (count: CounterState["counter"]["count"]) => void
  }
}

export type CounterSlice = CounterState & CounterActions

export const defaultCounterState: CounterState = {
  counter: {
    count: 0,
  },
}

export const counterSlice: StateCreator<AppStore, [], [], CounterSlice> = (
  set
) => ({
  ...defaultCounterState,
  setCounter: {
    resetCounter: () =>
      set((state) => ({ ...state, counter: defaultCounterState.counter })),
    incrementCounter: () =>
      set((state) => ({
        ...state,
        counter: { count: state.counter.count + 1 },
      })),
    decrementCounter: () =>
      set((state) => ({
        ...state,
        counter: { count: state.counter.count - 1 },
      })),
    incrementByNumber: (count) =>
      set((state) => ({
        ...state,
        counter: { count: state.counter.count + count },
      })),
    decrementByNumber: (count) =>
      set((state) => ({
        ...state,
        counter: { count: state.counter.count - count },
      })),
  },
})
