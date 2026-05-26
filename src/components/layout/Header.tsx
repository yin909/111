import { useNavigate } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

export function Header() {
  const navigate = useNavigate();
  const { currentUser } = useGameStore();

  return (
    <header className="h-16 bg-bgCard border-b border-borderColor flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
          <input
            type="text"
            placeholder="搜索玩家、赛事..."
            className="bg-bgDark border border-borderColor rounded-lg pl-10 pr-4 py-2 text-sm w-64 focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-hover transition-colors">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
        </button>
        
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-hover transition-colors"
        >
          {currentUser ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.username}
              className="w-9 h-9 rounded-full border-2 border-primary object-cover"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-borderColor flex items-center justify-center">
              <User size={20} />
            </div>
          )}
          <span className="hidden md:block text-sm font-medium">{currentUser?.username || '登录'}</span>
        </button>
      </div>
    </header>
  );
}
