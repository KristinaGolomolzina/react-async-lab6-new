import { useDispatch, useSelector } from 'react-redux'

import {
  fetchFeedbacks,
  addFeedback,
  deleteFeedback,
  registerUser,
  loginUser,
  updateProfile,
  getProfile,
  clearError,
  clearSuccess,
  logout
} from '../store/apiSlice'

// Кастомный хук для удобной работы с API
export const useApi = () => {
  const dispatch = useDispatch()
  const apiState = useSelector(state => state.api)

  console.log("🔍 useApi состояние:", apiState);

  return {
    // Состояние
    ...apiState,
    // Методы для отзывов
    loadFeedbacks: () => dispatch(fetchFeedbacks()),
    createFeedback: (feedbackData) => dispatch(addFeedback(feedbackData)),
    removeFeedback: (feedbackId) => dispatch(deleteFeedback(feedbackId)),

    // Методы для авторизации
    register: (userData) => dispatch(registerUser(userData)),
    login: (credentials) => dispatch(loginUser(credentials)),
    logout: () => dispatch(logout()),

    // Методы для профиля
    updateUserProfile: (userId, profileData) =>
      dispatch(updateProfile({ userId, profileData })),
    loadProfile: (userId) => dispatch(getProfile(userId)),

    // Вспомогательные методы
    clearApiError: () => dispatch(clearError()),
    clearApiSuccess: () => dispatch(clearSuccess())
  }
}