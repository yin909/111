import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Users, Plus, Trophy, Gamepad2, Users2, Crosshair } from 'lucide-react';
import { maps, gameModes, friends } from '@/data/mockData';
import { useGameStore } from '@/store/gameStore';

const modeIcons: Record<string, typeof Trophy> = {
  competitive: Trophy,
  casual: Gamepad2,
  wingman: Users2,
  deathmatch: Crosshair,
};

export function Matchmaking() {
  const navigate = useNavigate();
  const { selectedGameMode, setSelectedGameMode, selectedMap, setSelectedMap, matchmakingStatus, setMatchmakingStatus } = useGameStore();
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (matchmakingStatus === 'searching') {
      setCountdown(30);
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            setMatchmakingStatus('found');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [matchmakingStatus, setMatchmakingStatus]);

  const handleStartMatch = () => {
    if (matchmakingStatus === 'idle') {
      setMatchmakingStatus('searching');
    } else if (matchmakingStatus === 'found') {
      setMatchmakingStatus('idle');
      alert('匹配成功！即将进入对局...');
    }
  };

  return (
    <div className="p-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-8 bg-primary rounded-full"></span>
              选择战术模式
            </h2>
            <div className="flex gap-4 flex-wrap">
              {gameModes.map((mode) => {
                const Icon = modeIcons[mode.id] || Gamepad2;
                const isSelected = selectedGameMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedGameMode(mode.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 ${
                      isSelected 
                        ? 'bg-primary text-bgDark' 
                        : 'bg-bgCard border border-borderColor hover:border-primary'
                    }`}
                  >
                    <Icon size={32} />
                    <span className="font-bold">{mode.name}</span>
                    <span className={`text-xs ${isSelected ? 'text-bgDark/70' : 'text-textSecondary'}`}>
                      {mode.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded-full"></span>
              选择生死地图
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {maps.map((map) => {
                const isSelected = selectedMap === map.id;
                return (
                  <button
                    key={map.id}
                    onClick={() => setSelectedMap(isSelected ? '' : map.id)}
                    className={`relative rounded-xl overflow-hidden transition-all duration-300 group ${
                      isSelected ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={map.thumbnailUrl} 
                        alt={map.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-bgCard/90 via-transparent to-transparent">
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className={`font-display font-bold ${isSelected ? 'text-primary' : 'text-white'}`}>
                          {map.name}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-bgDark" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {matchmakingStatus !== 'idle' && (
            <section className="card p-8 text-center">
              {matchmakingStatus === 'searching' ? (
                <>
                  <div className="w-24 h-24 mx-auto mb-6 relative">
                    <div className="absolute inset-0 border-4 border-borderColor rounded-full animate-spin"></div>
                    <div className="absolute inset-2 border-4 border-primary rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-display font-bold text-primary">{countdown}s</span>
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-2">正在寻找比赛...</h3>
                  <p className="text-textSecondary mb-6">正在匹配同等级玩家，请稍候</p>
                  <div className="flex justify-center gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-display font-bold text-primary">128</p>
                      <p className="text-xs text-textSecondary">在线等待</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-display font-bold text-secondary">5</p>
                      <p className="text-xs text-textSecondary">预计分钟</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-2 text-green-500">匹配成功！</h3>
                  <p className="text-textSecondary mb-6">即将进入对局，请准备</p>
                  <button 
                    onClick={handleStartMatch}
                    className="btn-primary text-lg py-4"
                  >
                    进入游戏
                  </button>
                </>
              )}
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg flex items-center gap-2">
                <Users size={20} className="text-primary" />
                当前小队
              </h3>
              <button className="text-primary text-sm flex items-center gap-1 hover:underline">
                <Plus size={16} />
                邀请好友
              </button>
            </div>
            <div className="space-y-3">
              {friends.slice(0, 3).map((friend) => (
                <div 
                  key={friend.id}
                  className="flex items-center justify-between p-3 bg-bgDark rounded-lg hover:bg-hover transition-colors cursor-pointer group"
                  onClick={() => navigate(`/profile/${friend.id}`)}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={friend.avatarUrl} 
                      alt={friend.username}
                      className="w-10 h-10 rounded-full object-cover border-2 border-primary"
                    />
                    <div>
                      <p className="font-medium">{friend.username}</p>
                      <p className={`text-xs ${
                        friend.status === 'online' ? 'text-green-500' :
                        friend.status === 'away' ? 'text-yellow-500' :
                        'text-textSecondary'
                      }`}>
                        {friend.status === 'online' ? '在线' : friend.status === 'away' ? '离开' : '离线'}
                      </p>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-lg group-hover:bg-primary group-hover:text-bgDark transition-colors">
                    邀请
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">匹配设置</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">允许组队匹配</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-borderColor peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">语音聊天</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-borderColor peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">显示队友段位</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-borderColor peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </section>

          <button 
            onClick={handleStartMatch}
            className={`w-full py-4 rounded-xl font-display font-bold text-lg transition-all duration-300 ${
              matchmakingStatus === 'idle' 
                ? 'btn-primary animate-pulse-glow' 
                : matchmakingStatus === 'searching'
                ? 'bg-secondary hover:bg-secondary/80 text-white'
                : 'bg-green-500 hover:bg-green-500/80 text-white'
            }`}
          >
            {matchmakingStatus === 'idle' ? (
              <span className="flex items-center justify-center gap-2">
                <Play size={20} />
                开始寻找比赛
              </span>
            ) : matchmakingStatus === 'searching' ? (
              '取消匹配'
            ) : (
              '进入游戏'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
