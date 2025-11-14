import { useEffect, useState, useCallback } from "react"
import { useApi } from "../hooks/useApi"
import "./FeedbackList.css"

const FeedbackList = () => {
    const { 
        feedbacks, 
        loading, 
        error, 
        loadFeedbacks, 
        removeFeedback,
        user 
    } = useApi()
    
    const [isInitialized, setIsInitialized] = useState(false)

    // Используем useCallback для стабильной функции загрузки
    const loadData = useCallback(async () => {
        console.log("Начинаем загрузку отзывов...")
        try {
            await loadFeedbacks()
            console.log("Загрузка отзывов завершена")
        } catch (err) {
            console.error("Ошибка загрузки:", err)
        } finally {
            setIsInitialized(true)
            console.log("Инициализация завершена")
        }
    }, [loadFeedbacks])

    useEffect(() => {
        // Загружаем данные только если еще не инициализированы
        if (!isInitialized) {
            loadData()
        }
    }, [isInitialized, loadData]) // Добавляем loadData в зависимости

    if (loading && !isInitialized) {
        return (
            <div className="feedback-list loading">
                <p>Загрузка отзывов...</p>
            </div>
        )
    }

    // Ошибка
    if (error) {
        return (
            <div className="feedback-list error">
                <p>Ошибка при загрузке отзывов</p>
                <div style={{ fontSize: '12px', marginTop: '10px' }}>
                    {error}
                </div>
            </div>
        )
    }

    // Если отзывов нет
    if (!feedbacks || feedbacks.length === 0) {
        return (
            <div className="feedback-list empty">
                <p>Пока нет отзывов:(</p>
            </div>
        )
    }

    // Функция для отображения рейтинга
    const renderRatingText = (rating) => {
        const ratingTexts = {
            1: "Очень плохо",
            2: "Плохо",
            3: "Удовлетворительно",
            4: "Хорошо",
            5: "Отлично"
        };
        return ratingTexts[rating] || "Не указано";
    }

    // Функция удаления отзыва
    const handleDelete = async (id) => {
        if (window.confirm('Удалить этот отзыв?')) {
            await removeFeedback(id);
            // Перезагружаем список
            loadData();
        }
    }

    return (
        <div className="feedback-list">
            <div>
                <h3 className="feedback-title">
                    Отзывы пользователей ({feedbacks.length})
                    {user && (
                        <span style={{ 
                            fontSize: '14px', 
                            color: '#666', 
                            marginLeft: '10px',
                            fontWeight: 'normal'
                        }}>
                            (Вы вошли как: {user.username})
                        </span>
                    )}
                </h3>
            </div>

            {feedbacks.map(feedback => (
                <div key={feedback.id} className="feedback-item">
                    <div className="feedback-header">
                        <div className="feedback-user-info">
                            <strong className="feedback-name">{feedback.name}</strong>
                            <div className="feedback-rating">
                                {renderRatingText(Number(feedback.rating))}
                            </div>
                        </div>
                        {/* Временно показываем кнопку удаления для всех */}
                        <button
                            className="delete-button"
                            onClick={() => handleDelete(feedback.id)}
                            title="Удалить отзыв"
                        >
                            Удалить
                        </button>
                    </div>

                    <div className="feedback-date">
                        Дата: {feedback.createdAt ? new Date(feedback.createdAt).toLocaleDateString('ru-RU') : 'Неизвестно'}
                    </div>

                    <div className="feedback-message">
                        {feedback.message}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default FeedbackList;