import HomeScreen from './components/HomeScreen';
import './style.css';

export default function App() {
  return (
    <div className='font-sans bg-slate-50 min-h-screen'>
      <div className='max-w-md mx-auto px-4 py-6'>
        <HomeScreen />
      </div>
    </div>
  );
}
