import { useNavigate } from 'react-router-dom';
import { Play, Users, ChevronRight, Zap } from 'lucide-react';
import { tournaments, activeMatches, newsArticles, friends } from '@/data/mockData';

export function Homepage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 animate-fade-in">
      <section className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
        <div className="relative bg-bgCard border border-borderColor rounded-2xl p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">VANGUARD MASTERS</span>
              </div>
              <h2 className="font-display text-3xl lg:text-5xl font-bold text-textPrimary mb-4">
                <span className="text-primary">VANGUARD</span> MASTERS
                <br />
                2024 FINALS
              </h2>
              <p className="text-textSecondary mb-6 max-w-xl">
                顶尖战队已在雷克雅未克就位，见证传奇诞生，赢取专属 Vanguard 武器涂层。
              </p>
              <div className="flex gap-4">
                <button 
                  className="btn-primary flex items-center gap-2"
                  onClick={() => navigate('/tournaments')}
                >
                  <Play size={20} />
                  立即加入
                </button>
                <button 
                  className="btn-secondary flex items-center gap-2"
                  onClick={() => navigate('/tournaments')}
                >
                  查看赛事详情
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-4xl font-display font-bold text-primary">1,284,502</p>
                <p className="text-textSecondary text-sm">实时观看</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-display font-bold text-secondary">42,910</p>
                <p className="text-textSecondary text-sm">参赛战队</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-bold flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full"></span>
                正在进行的对局
              </h3>
              <button className="text-primary text-sm hover:underline flex items-center gap-1">
                查看全部
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {activeMatches.map((match) => (
                <div 
                  key={match.id}
                  className="card flex items-center justify-between p-4 cursor-pointer hover:border-primary"
                  onClick={() => navigate('/matchmaking')}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <img src={match.teamAAvatar} alt={match.teamAName} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="text-center">
                        <p className="font-bold text-sm">{match.teamAName}</p>
                        <p className="text-2xl font-display font-bold text-primary">{match.teamAScore}</p>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-textSecondary">VS</div>
                    <div className="flex items-center gap-2">
                      <div className="text-center">
                        <p className="font-bold text-sm">{match.teamBName}</p>
                        <p className="text-2xl font-display font-bold text-secondary">{match.teamBScore}</p>
                      </div>
                      <img src={match.teamBAvatar} alt={match.teamBName} className="w-12 h-12 rounded-lg object-cover" />
                    </div>
                  </div>
                  <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
                    <Play size={16} />
                    观看/加入
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="text-primary" size={24} />
              <div>
                <h3 className="font-display font-bold text-lg">准备好加入下一场对局了吗？</h3>
                <p className="text-textSecondary text-sm">预计等待时间: 3-5分钟</p>
              </div>
            </div>
            <button 
              className="w-full btn-primary text-lg py-4 animate-pulse-glow"
              onClick={() => navigate('/matchmaking')}
            >
              开始匹配
            </button>
          </section>

          <section>
            <h3 className="font-display text-xl font-bold flex items-center gap-2 mb-4">
              <span className="w-1 h-6 bg-primary rounded-full"></span>
              情报中心
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {newsArticles.map((article) => (
                <div 
                  key={article.id}
                  className="card p-0 overflow-hidden cursor-pointer group"
                  onClick={() => alert('资讯详情弹窗')}
                >
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bgCard via-transparent to-transparent"></div>
                  </div>
                  <div className="p-4">
                    <p className="font-medium mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </p>
                    <p className="text-textSecondary text-xs">{article.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Users size={20} className="text-primary" />
              全球战力榜
            </h3>
            <div className="space-y-3">
              {friends.slice(0, 5).map((friend, index) => (
                <div key={friend.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-hover transition-colors cursor-pointer">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    index === 0 ? 'bg-yellow-500 text-bgDark' :
                    index === 1 ? 'bg-gray-400 text-bgDark' :
                    index === 2 ? 'bg-amber-600 text-white' :
                    'bg-borderColor text-textSecondary'
                  }`}>
                    {index + 1}
                  </span>
                  <img 
                    src={friend.avatarUrl} 
                    alt={friend.username}
                    className="w-8 h-8 rounded-full object-cover"
                    onClick={() => navigate(`/profile/${friend.id}`)}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{friend.username}</p>
                    <p className="text-xs text-textSecondary">Rank #{(index + 1) * 100}</p>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${
                    friend.status === 'online' ? 'bg-green-500' :
                    friend.status === 'away' ? 'bg-yellow-500' :
                    'bg-gray-500'
                  }`}></span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">系统状态</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-textSecondary">服务器状态</span>
                  <span className="text-green-500 font-medium">稳定</span>
                </div>
                <div className="h-2 bg-bgDark rounded-full overflow-hidden">
                  <div className="h-full w-full bg-green-500"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-textSecondary">在线人数</span>
                  <span className="text-primary font-medium">1,284,502</span>
                </div>
                <div className="h-2 bg-bgDark rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-primary"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-textSecondary">匹配队列</span>
                  <span className="text-textPrimary font-medium">32,847</span>
                </div>
                <div className="h-2 bg-bgDark rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-secondary"></div>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">今日任务</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-bgDark rounded-lg">
                <div>
                  <p className="font-medium text-sm">完成3场对局</p>
                  <p className="text-xs text-textSecondary">奖励: 500 XP</p>
                </div>
                <span className="text-primary font-bold">2/3</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-bgDark rounded-lg">
                <div>
                  <p className="font-medium text-sm">获得10次击杀</p>
                  <p className="text-xs text-textSecondary">奖励: 200 XP</p>
                </div>
                <span className="text-primary font-bold">8/10</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-bgDark rounded-lg">
                <div>
                  <p className="font-medium text-sm">观看赛事直播</p>
                  <p className="text-xs text-textSecondary">奖励: 100 XP</p>
                </div>
                <span className="text-green-500 font-bold">完成</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
