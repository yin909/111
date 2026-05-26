import { useNavigate, useParams } from 'react-router-dom';
import { Trophy, Target, Clock, Award, Users, ChevronRight, Edit3, Share2, Image } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { friends, inventoryItems, matchHistory } from '@/data/mockData';

export function PlayerProfile() {
  const navigate = useNavigate();
  const params = useParams();
  const { currentUser } = useGameStore();
  
  const isViewingOtherProfile = params.id && params.id !== currentUser?.id;
  const profileUser = currentUser;

  if (!profileUser) {
    return <div className="p-6">用户未登录</div>;
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return 'text-yellow-400';
      case 'Epic': return 'text-purple-400';
      case 'Rare': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="p-6 animate-fade-in">
      <section className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-bgCard to-secondary/20"></div>
        <div className="relative bg-bgCard border border-borderColor rounded-2xl p-8">
          <div className="flex flex-col lg:flex-row items-start gap-8">
            <div className="relative">
              <img 
                src={profileUser.avatarUrl} 
                alt={profileUser.username}
                className="w-32 h-32 lg:w-40 lg:h-40 rounded-xl object-cover border-4 border-primary"
              />
              <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-bgDark border border-primary rounded-full">
                <span className="font-display font-bold text-primary">Lv.{profileUser.level}</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="font-display text-3xl font-bold">{profileUser.username}</h1>
                <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">
                  VANGUARD ELITE
                </span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-textSecondary">Rank #{profileUser.rank}</span>
                <span className="text-textSecondary">|</span>
                <span className="text-textSecondary">自 {profileUser.created_at} 开始游戏</span>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-bgDark font-bold rounded-lg hover:bg-primary/90 transition-colors">
                  <Edit3 size={16} />
                  编辑资料
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-borderColor text-textPrimary font-bold rounded-lg hover:bg-hover transition-colors">
                  <Share2 size={16} />
                  分享
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bgDark rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Award size={20} className="text-primary" />
                  <span className="text-2xl font-display font-bold text-primary">{profileUser.rank}</span>
                </div>
                <p className="text-textSecondary text-xs">天梯排名</p>
              </div>
              <div className="bg-bgDark rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Trophy size={20} className="text-secondary" />
                  <span className="text-2xl font-display font-bold text-secondary">{profileUser.totalMatches}</span>
                </div>
                <p className="text-textSecondary text-xs">总对局数</p>
              </div>
              <div className="bg-bgDark rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Target size={20} className="text-green-500" />
                  <span className="text-2xl font-display font-bold text-green-500">{profileUser.winRate}%</span>
                </div>
                <p className="text-textSecondary text-xs">胜率</p>
              </div>
              <div className="bg-bgDark rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Clock size={20} className="text-purple-400" />
                  <span className="text-2xl font-display font-bold text-purple-400">842h</span>
                </div>
                <p className="text-textSecondary text-xs">游戏时长</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Target size={20} className="text-primary" />
              战术分析
            </h3>
            <div className="flex items-center gap-8">
              <div className="relative w-48 h-48">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <polygon
                    points="50,5 95,25 95,75 50,95 5,75 5,25"
                    fill="none"
                    stroke="#2a2a3a"
                    strokeWidth="2"
                  />
                  <polygon
                    points="50,15 85,28 85,72 50,85 15,72 15,28"
                    fill="none"
                    stroke="#2a2a3a"
                    strokeWidth="1"
                  />
                  <polygon
                    points="50,25 75,35 75,65 50,75 25,65 25,35"
                    fill="none"
                    stroke="#2a2a3a"
                    strokeWidth="1"
                  />
                  <g transform="translate(50, 50)">
                    <path
                      d={`M ${0},${-45 * 0.9} L ${42 * 0.8},${-13 * 0.8} L ${30 * 0.7},${38 * 0.7} L ${-30 * 0.6},${38 * 0.6} L ${-42 * 0.85},${-13 * 0.85} Z`}
                      fill="rgba(0, 212, 255, 0.2)"
                      stroke="#00d4ff"
                      strokeWidth="2"
                    />
                  </g>
                  {[
                    { label: '精准度', angle: -90, value: 90 },
                    { label: '反应', angle: -30, value: 80 },
                    { label: '意识', angle: 30, value: 70 },
                    { label: '策略', angle: 90, value: 60 },
                    { label: '团队', angle: 150, value: 85 },
                    { label: '抗压', angle: 210, value: 75 },
                  ].map((stat, i) => {
                    const angleRad = (stat.angle - 90) * (Math.PI / 180);
                    const x = 50 + 45 * Math.cos(angleRad);
                    const y = 50 + 45 * Math.sin(angleRad);
                    return (
                      <g key={i}>
                        <line x1="50" y1="50" x2={x} y2={y} stroke="#2a2a3a" strokeWidth="1" />
                        <text x={x} y={y} fill="#888899" fontSize="9" textAnchor="middle" dominantBaseline="middle">
                          {stat.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4">
                {[
                  { label: 'K/D 比率', value: '1.82', color: 'text-primary' },
                  { label: '爆头率', value: '54.2%', color: 'text-secondary' },
                  { label: '平均击杀', value: '28', color: 'text-green-500' },
                  { label: '助攻', value: '8.5', color: 'text-purple-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-bgDark rounded-lg p-4">
                    <p className="text-textSecondary text-sm mb-1">{stat.label}</p>
                    <p className={`text-2xl font-display font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Clock size={20} className="text-primary" />
              对局记录
            </h3>
            <div className="space-y-3">
              {matchHistory.map((match) => (
                <div 
                  key={match.id}
                  className="flex items-center justify-between p-4 bg-bgDark rounded-lg hover:bg-hover transition-colors cursor-pointer"
                  onClick={() => alert(`对局详情: ${match.map} - ${match.result}`)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      match.result === 'WIN' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}>
                      <span className={`font-display font-bold ${
                        match.result === 'WIN' ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {match.result === 'WIN' ? 'W' : 'L'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{match.map}</p>
                      <p className="text-textSecondary text-sm">{match.date}</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className={`font-bold ${
                      match.result === 'WIN' ? 'text-green-500' : 'text-red-500'
                    }`}>{match.score}</p>
                  </div>
                  <div className="flex gap-6">
                    <div className="text-center">
                      <p className="font-display font-bold text-primary">{match.kills}</p>
                      <p className="text-textSecondary text-xs">击杀</p>
                    </div>
                    <div className="text-center">
                      <p className="font-display font-bold text-secondary">{match.deaths}</p>
                      <p className="text-textSecondary text-xs">死亡</p>
                    </div>
                    <div className="text-center">
                      <p className="font-display font-bold text-purple-400">{match.assists}</p>
                      <p className="text-textSecondary text-xs">助攻</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-textSecondary" />
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Image size={20} className="text-primary" />
              珍贵收藏
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {inventoryItems.map((item) => (
                <div 
                  key={item.id}
                  className="bg-bgDark rounded-xl p-3 cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => alert(`饰品详情: ${item.itemName}`)}
                >
                  <div className="relative h-32 mb-3 rounded-lg overflow-hidden">
                    <img 
                      src={item.itemImage} 
                      alt={item.itemName}
                      className="w-full h-full object-cover"
                    />
                    <span className={`absolute top-2 right-2 px-2 py-0.5 text-xs font-bold rounded-full bg-bgDark/80 ${getRarityColor(item.itemRarity)}`}>
                      {item.itemRarity}
                    </span>
                  </div>
                  <p className="font-medium text-sm mb-1 line-clamp-1">{item.itemName}</p>
                  <p className="text-primary font-display font-bold">${item.itemValue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Users size={20} className="text-primary" />
              好友列表
            </h3>
            <div className="space-y-3">
              {friends.map((friend) => (
                <div 
                  key={friend.id}
                  className="flex items-center justify-between p-3 bg-bgDark rounded-lg hover:bg-hover transition-colors cursor-pointer"
                  onClick={() => navigate(`/profile/${friend.id}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img 
                        src={friend.avatarUrl} 
                        alt={friend.username}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-bgDark ${
                        friend.status === 'online' ? 'bg-green-500' :
                        friend.status === 'away' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}></span>
                    </div>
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
                  <button className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-lg hover:bg-primary hover:text-bgDark transition-colors">
                    邀请
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">成就徽章</h3>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div 
                  key={i}
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    i <= 5 ? 'bg-primary/20' : 'bg-bgDark'
                  }`}
                >
                  {i <= 5 ? (
                    <Trophy size={24} className="text-primary" />
                  ) : (
                    <div className="w-6 h-6 border-2 border-borderColor rounded-full flex items-center justify-center">
                      <span className="text-textSecondary text-xs">?</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">最近活动</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy size={16} className="text-green-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">获得胜利</p>
                  <p className="text-textSecondary text-xs">2小时前</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">达成 30 击杀</p>
                  <p className="text-textSecondary text-xs">5小时前</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Image size={16} className="text-secondary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">获得新饰品</p>
                  <p className="text-textSecondary text-xs">1天前</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
