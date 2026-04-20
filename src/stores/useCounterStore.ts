import { create } from 'zustand'

/** 全局计数演示：展示 Zustand 最小用法 */
interface CounterState {
  count: number
  inc: () => void
  reset: () => void
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
  reset: () => set({ count: 0 }),
}))
