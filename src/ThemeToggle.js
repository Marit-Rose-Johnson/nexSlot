import { Sun, Moon } from 'lucide-react';
import { Button } from './ui/Button';

export function ThemeToggle({ isDark, onToggle }) {
  return (
    <Button
      onClick={onToggle}
      variant="outline"
      size="sm"
      className="w-9 h-9 p-0 border-gray-600 hover:bg-gray-700"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-yellow-400" />
      ) : (
        <Moon className="w-4 h-4 text-gray-600" />
      )}
    </Button>
  );
}
