"use client"

import { useAppStore } from "@/frontend/store/provider"

export default function Home() {
  const {
    counter: { count },
    setCounter: {
      incrementCounter,
      decrementCounter,
      incrementByNumber,
      decrementByNumber,
      resetCounter,
    },
  } = useAppStore((state) => state)
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <div className="flex items-center justify-center gap-8">
          <p>{count}</p>
          <button onClick={() => incrementCounter()}>increment</button>
          <button onClick={() => decrementCounter()}>decrement</button>
          <button onClick={() => incrementByNumber(5)}>increment by 5</button>
          <button onClick={() => decrementByNumber(5)}>decrement by 5</button>
          <button onClick={() => resetCounter()}>reset</button>
        </div>
      </main>
    </div>
  )
}
