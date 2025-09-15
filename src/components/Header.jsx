import { Sticker as Sticky, Plus, List } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle'; // <--- Import ThemeToggle

const Header = () => {
  const { pathname } = useLocation();
  
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-yellow-600 font-bold text-xl">
            <Sticky size={24} />
            <span>Sticky Notes</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                pathname === '/' 
                  ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-700 dark:text-yellow-100' 
                  : 'hover:bg-gray-100 text-gray-700 dark:hover:bg-gray-700 dark:text-gray-200'
              }`}
            >
              <Plus size={18} />
              <span>Create</span>
            </Link>
            
            <Link 
              to="/notes" 
              className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                pathname === '/notes' 
                  ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-700 dark:text-yellow-100' 
                  : 'hover:bg-gray-100 text-gray-700 dark:hover:bg-gray-700 dark:text-gray-200'
              }`}
            >
              <List size={18} />
              <span>View All</span>
            </Link>

            {/* Theme toggle button */}
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
