"use client"

import { useAppStore } from "@/frontend/store/provider"
import { useId } from "react"
import { toast } from "react-toastify"
import { addTodo } from "./actions/todoAction"

export default function Home() {
  const id = useId()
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

  const handleIncrementCounter = () => {
    toast.success("IncrementCounter")
    addTodo("current counter is " + count)
    incrementCounter()
  }
  const handleDecrementCounter = () => {
    toast.success("DecrementCounter")
    addTodo("current counter is " + count)
    decrementCounter()
  }
  const handleIncrementByNumber = (x: number) => {
    toast.success("IncrementByNumber")
    addTodo("current counter is " + count)
    incrementByNumber(x)
  }
  const handleDecrementByNumber = (x: number) => {
    toast.success("DecrementByNumber")
    addTodo("current counter is " + count)
    decrementByNumber(x)
  }
  const handleResetCounter = () => {
    toast.success("ResetCounter")
    addTodo("current counter is " + 0)
    resetCounter()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <div className="flex items-center justify-center gap-8">
          <p>{count}</p>
          <button onClick={() => handleIncrementCounter()}>increment</button>
          <button onClick={() => handleDecrementCounter()}>decrement</button>
          <button onClick={() => handleIncrementByNumber(5)}>
            increment by 5
          </button>
          <button onClick={() => handleDecrementByNumber(5)}>
            decrement by 5
          </button>
          <button onClick={() => handleResetCounter()}>reset</button>
        </div>
      </main>
    </div>
  )
}
