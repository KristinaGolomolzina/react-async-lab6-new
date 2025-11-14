import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux'; // Импортируем Provider
import { store } from './store/Store.js'; // Импортируем store
import './App.css';
import Pattern from './components/Pattern';
import { ThemeProvider } from './components/ThemeContext.js';
import Navigation from './components/Navigation.js';
import useLoginState from './hooks/useLoginState.js';
import LoginForm from './components/form/LoginForm.js';

function AppContent() {
  //  хук для управления авторизацией
  const { isLoggedIn, login, logout } = useLoginState();
  return (
    <div className="App">
      <Router>
        {/* 
          Навигация всегда отображается, но профиль показывается только 
          когда пользователь авторизован 
        */}
        <Navigation isLoggedIn={isLoggedIn} onLogout={logout} />

        {/*
          Условный рендеринг:
          - Если isLoggedIn = true: показываем основное приложение
          - Если isLoggedIn = false: показываем форму авторизации
        */}
        {isLoggedIn ? (
          // Пользователь авторизован - показываем приложение
          <Pattern />
        ) : (
          // Пользователь не авторизован - показываем форму входа
          <div className="login-container">
            <div className="login-wrapper">
              <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
                Добро пожаловать!
              </h1>
              <LoginForm onLogin={login} />
            </div>
          </div>
        )}
      </Router>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}> 
      <ThemeProvider>
          <AppContent />
      </ThemeProvider>
    </Provider>
  );
}

export default App;