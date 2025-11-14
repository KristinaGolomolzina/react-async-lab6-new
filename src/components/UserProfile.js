import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

// Реализовать в правом верхнем углу профиль пользователя с кнопкой разлогина
const UserProfile = ({ onLogout }) => {
    const { colors } = useContext(ThemeContext);

    return (
        <div className="user-profile">
            {/* Блок с информацией о пользователе */}
            <div className="user-info">
                {/* Аватар пользователя */}
                <div className="user-avatar" style={{ backgroundColor: colors.primary }}>
                    картинка
                </div>
                <div className="user-name">Пользователь</div>
            </div>

            {/* Кнопка выхода */}
            <button
                className="logout-button"
                onClick={onLogout}
                style={{
                    backgroundColor: colors.primary,
                    color: 'white'
                }}
                title="Выйти из системы"
            >
                Выйти
            </button>
        </div>
    )
}

export default UserProfile