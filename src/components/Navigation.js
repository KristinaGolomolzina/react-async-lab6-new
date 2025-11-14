import { Link, useLocation } from 'react-router-dom';
import './Navigation.css'
import UserProfile from './UserProfile';


// Компонент навигации
// @param {Boolean} isLoggedIn - Статус авторизации пользователя
// @param {Function} onLogout - Функция для выхода из системы

function Navigation({ isLoggedIn, onLogout }) {
  const location = useLocation(); // Хук для получения текущего пути

  return (
    // nav используется для навигации
   <nav 
      className="navigation" 
    >
      <div className="nav-container">
        {/* Название приложения */}
        <div className="nav-brand">
          <Link to="/" className="logo-link">
            <h2 >
              Моё приложение
            </h2>
          </Link>
        </div>

        {/* Основное меню навигации */}
        <div className="nav-menu">
          <Link
            to="/"
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            
          >
            Главная
          </Link>
          <Link
            to="/about"
            className={location.pathname === '/about' ? 'nav-link active' : 'nav-link'}
            
          >
            О нас
          </Link>
          
        </div>

        {/* 
          Профиль пользователя 
          Показывается только если пользователь авторизован 
        */}
        <div className="nav-profile">
          {isLoggedIn && (
            <UserProfile onLogout={onLogout} />
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;