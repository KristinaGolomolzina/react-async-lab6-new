import { useCallback } from "react";
import { useState, useEffect } from "react";

// Реализовать кастомный хук useLoginState
// Выдает true / false -  статус авторизации
// Если true - отрисовать приложение, иначе форму авторизации
// Хранить статус авторизации можно в redux, context или localStore

// Кастомный хук для управления статусом авторизации
const useLoginState = () =>{
    // Получаем статус авторизации из localStorage или устанавливаем false по умолчанию
    const [isLoggedIn, setIsLoggedIn] = useState(()=> {
        const saved = localStorage.getItem('isLoggedIn');
        return saved? JSON.parse(saved) : false;
    })

    // Сохраняем статус в localStorage при изменении
    useEffect(() => {
        localStorage.setItem('isLoggedIn', JSON.stringify(isLoggedIn))
    }, [isLoggedIn])

    // Функция входа - useCallback чтобы не пересоздавалась при каждом рендере
    const login = useCallback(() => {
        console.log('Пользователь вошел в систему')
        setIsLoggedIn(true)
    }, [])

    // Функция выхода - useCallback чтобы не пересоздавалась при каждом рендере
    const logout = useCallback(() =>{
        console.log('Пользователь вышел из системы')
        setIsLoggedIn(false)
    }, [])

    // Возвращаем статус и функции для управления
    return{
        isLoggedIn,
        login,
        logout
    }
}

export default useLoginState