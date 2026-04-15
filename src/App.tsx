import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { TodoProvider } from './context/TodoContext';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './components/Dashboard/Dashboard';
import { TodoInput } from './components/TodoInput/TodoInput';
import { TodoList } from './components/TodoList/TodoList';

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <TodoProvider>
          <Layout>
            <Dashboard />
            <TodoInput />
            <TodoList />
          </Layout>
        </TodoProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}
