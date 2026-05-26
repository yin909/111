import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Gamepad2, Trophy, User, Settings, LogOut } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

const navItems = [
  { id: 'home', label: '首页', icon: Home, path: '/' },
  { id: 'matchmaking', label: '对局匹配', icon: Gamepad2, path: '/matchmaking' },
  { id: 'tournaments', label: '赛事中心', icon: Trophy, path: '/tournaments' },
  { id: 'profile', label: '个人中心', icon: User, path: '/profile' },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useGameStore();

  const getActiveId = () => {
    if (location.pathname === '/') return 'home';
    if (location.pathname.startsWith('/matchmaking')) return 'matchmaking';
    if (location.pathname.startsWith('/tournaments')) return 'tournaments';
    if (location.pathname.startsWith('/profile')) return 'profile';
    return 'home';
  };

  const activeId = getActiveId();

  return (
    <aside className="w-20 lg:w-56 bg-bgCard border-r border-borderColor flex flex-col h-full fixed left-0 top-0 z-40">
      <div className="p-4 border-b border-borderColor">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-cyan-400 rounded-lg flex items-center justify-center">
            <span className="font-display font-bold text-bgDark text-lg">V</span>
          </div>
          <div className="hidden lg:block">
            <h1 className="font-display font-bold text-primary">CSGO</h1>
            <p className="text-xs text-textSecondary">VANGUARD</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`nav-item w-full justify-center lg:justify-start ${isActive ? 'active' : ''}`}
            >
              <Icon size={24} />
              <span className="hidden lg:block font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-borderColor">
        <button className="nav-item w-full justify-center lg:justify-start text-textSecondary hover:text-secondary">
          <Settings size={24} />
          <span className="hidden lg:block font-medium">设置</span>
        </button>
        <button className="nav-item w-full justify-center lg:justify-start text-textSecondary hover:text-secondary mt-1">
          <LogOut size={24} />
          <span className="hidden lg:block font-medium">退出</span>
        </button>
      </div>

      {currentUser && (
        <div className="p-4 border-t border-borderColor hidden lg:block">
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/profile')}>
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.username}
              className="w-10 h-10 rounded-full border-2 border-primary object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{currentUser.username}</p>
              <p className="text-xs text-textSecondary">Lv.{currentUser.level}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
