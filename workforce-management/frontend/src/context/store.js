import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('authToken') || null,
  isLoading: false,
  error: null,

  setUser: (user) => {
    set({ user })
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  },

  setToken: (token) => {
    set({ token })
    if (token) {
      localStorage.setItem('authToken', token)
    } else {
      localStorage.removeItem('authToken')
    }
  },

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  logout: () => {
    set({ user: null, token: null })
    localStorage.removeItem('user')
    localStorage.removeItem('authToken')
  },

  isAuthenticated: () => {
    const state = useAuthStore.getState()
    return !!state.token && !!state.user
  },

  hasRole: (role) => {
    const state = useAuthStore.getState()
    return state.user?.role === role
  },
}))

export const useAttendanceStore = create((set) => ({
  todayAttendance: null,
  attendanceHistory: [],
  isLoading: false,
  punchedIn: false,
  onBreak: false,
  workingTime: 0,
  breakTime: 0,

  setTodayAttendance: (attendance) => set({ todayAttendance: attendance }),

  setAttendanceHistory: (history) => set({ attendanceHistory: history }),

  setPunchedIn: (punchedIn) => set({ punchedIn }),

  setOnBreak: (onBreak) => set({ onBreak }),

  setWorkingTime: (time) => set({ workingTime: time }),

  setBreakTime: (time) => set({ breakTime: time }),

  setLoading: (isLoading) => set({ isLoading }),

  incrementWorkingTime: () => {
    set((state) => ({
      workingTime: state.workingTime + 1,
    }))
  },

  incrementBreakTime: () => {
    set((state) => ({
      breakTime: state.breakTime + 1,
    }))
  },

  reset: () => {
    set({
      todayAttendance: null,
      attendanceHistory: [],
      punchedIn: false,
      onBreak: false,
      workingTime: 0,
      breakTime: 0,
    })
  },
}))

export const useUiStore = create((set) => ({
  sidebarOpen: true,
  notification: null,
  isLoading: false,
  modalOpen: false,
  darkMode: true,

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  showNotification: (notification) => set({ notification }),

  hideNotification: () => set({ notification: null }),

  setLoading: (isLoading) => set({ isLoading }),

  setModalOpen: (modalOpen) => set({ modalOpen }),

  toggleDarkMode: () =>
    set((state) => ({
      darkMode: !state.darkMode,
    })),
}))

export default {
  useAuthStore,
  useAttendanceStore,
  useUiStore,
}
