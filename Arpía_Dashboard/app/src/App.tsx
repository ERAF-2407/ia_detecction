import { Dashboard } from './components/Dashboard';
import { ThemeProvider } from './components/ThemeProvider';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <Dashboard />
    </ThemeProvider>
  );
}

export default App;
