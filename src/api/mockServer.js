// Реализовать или использовать простой REST сервер
// Реализовать несколько (GET, POST, PUT, DELETE) запросов на сервер 
// используя промисы JS (fetch, axios).

// Простой mock REST API сервер на основе localStorage
// Имитирует реальный бэкенд с задержками

const api_delay = 500;

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const storage_keys = {
    users: 'api_users',
    feedbacks: 'api_feedbacks',
    profiles: 'api_profiles'
}

// Инициализация данных при первом запуске
const initializeData = () => {
    if (!localStorage.getItem(storage_keys.users)) {
        localStorage.setItem(storage_keys.users, JSON.stringify([
            { id: 1, username: 'admin', password: 'admin' }
        ]))
    }
    if (!localStorage.getItem(storage_keys.feedbacks)) {
        localStorage.setItem(storage_keys.feedbacks, JSON.stringify([]))
    }
    if (!localStorage.getItem(storage_keys.profiles)) {
        localStorage.setItem(storage_keys.profiles, JSON.stringify([]))
    }
}

// Получить данные из localStorage
const getData = (key) => {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
}

// Сохранить данные в localStorage
const setData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data))
}

// Mock API методы
const mockAPI = {
    // GET запрос для получения всех отзывов
    getFeedback: async function () {
        await delay(api_delay)
        initializeData()
        const feedbacks = getData(storage_keys.feedbacks)
        return { success: true, data: feedbacks }
    },

    // POST запрос - добавить новый отзыв
    addFeedback: async function (feedbackData) {
        await delay(api_delay)
        const feedbacks = getData(storage_keys.feedbacks)
        const newFeedback = {
            id: Date.now(), 
            ...feedbackData,
            createdAt: new Date().toISOString()
        }
        feedbacks.push(newFeedback)
        setData(storage_keys.feedbacks, feedbacks) // Сохраняет в localStorage

        return { success: true, data: newFeedback }
    },

    // DELETE запрос - удалить отзыв
    deleteFeedback: async function (id) {
        await delay(api_delay)
        const feedbacks = getData(storage_keys.feedbacks)
        const filteredFeedbacks = feedbacks.filter(feedback => feedback.id !== id)
        setData(storage_keys.feedbacks, filteredFeedbacks)

        return { success: true, message: 'Отзыв был удален.' }
    },

    // POST запрос - регистрация пользователя
    register: async function (userData) {
        await delay(api_delay)
        initializeData()
        const users = getData(storage_keys.users)

        // Проверяем, нет ли уже пользователя с таким username
        const existingUser = users.find(user => user.username === userData.username)
        if (existingUser) {
            return {
                success: false,
                error: 'Пользователь с таким именем уже существует'
            }
        }

        const newUser = {
            id: Date.now(), 
            ...userData,
            createdAt: new Date().toISOString()
        }

        users.push(newUser)
        setData(storage_keys.users, users)

        return { success: true, data: newUser }
    },

    // POST запрос - авторизация пользователя
    login: async function (credentials) {
        await delay(api_delay)
        initializeData()
        const users = getData(storage_keys.users)

        console.log('Поиск пользователя:', credentials)
        console.log('Все пользователи в системе:', users)

        // Ищем пользователя по username и password
        const user = users.find(u => 
            u.username === credentials.username && u.password === credentials.password
        )

        console.log('Найденный пользователь:', user)

        if (!user) {
            console.log(' Пользователь не найден')
            return { 
                success: false, 
                error: 'Неверное имя пользователя или пароль!' 
            }
        }

        console.log('Успешный вход для пользователя:', user.username)
        return {
            success: true,
            data: {
                id: user.id,
                username: user.username
            }
        }
    },

    // PUT запрос - обновить профиль пользователя
    updateProfile: async function (userId, profileData) {
        await delay(api_delay)
        const profiles = getData(storage_keys.profiles)

        const existingProfileIndex = profiles.findIndex(p => p.userId === userId)

        if (existingProfileIndex !== -1) {
            // Обновляем существующий профиль
            profiles[existingProfileIndex] = {
                ...profiles[existingProfileIndex],
                ...profileData,
                updatedAt: new Date().toISOString()
            };
        } else {
            // Создаем новый профиль
            profiles.push({
                id: Date.now(),
                userId,
                ...profileData,
                createdAt: new Date().toISOString()
            });
        }

        setData(storage_keys.profiles, profiles)
        return {
            success: true,
            data: profiles.find(p => p.userId === userId)
        };
    },

    getProfile: async function (userId) {
        await delay(api_delay);
        const profiles = getData(storage_keys.profiles);
        const profile = profiles.find(p => p.userId === userId);

        return {
            success: true, 
            data: profile || null
        };
    }
}

export default mockAPI