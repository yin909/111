import { useState } from 'react';
import { Play, Trophy, Calendar, Clock, Users, ChevronRight, ExternalLink } from 'lucide-react';
import { tournaments, tournamentMatches } from '@/data/mockData';
import { useGameStore } from '@/store/gameStore';

export function Tournaments() {
  const [selectedTournament, setSelectedTournament] = useState(tournaments[0]);
  const { openModal } = useGameStore();

  const handleWatchLive = () => {
    openModal('live');
  };

  return (
    <div className="p-6 animate-fade-in">
      <section className="flex gap-4 overflow-x-auto pb-4 mb-8">
        {tournaments.map((tournament) => (
          <button
            key={tournament.id}
            onClick={() => setSelectedTournament(tournament)}
            className={`flex-shrink-0 w-72 card p-4 text-left transition-all duration-300 ${
              selectedTournament.id === tournament.id 
                ? 'border-primary shadow-lg shadow-primary/20' 
                : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                tournament.status === 'active' 
                  ? 'bg-red-500/20 text-red-500' 
                  : 'bg-primary/20 text-primary'
              }`}>
                {tournament.status === 'active' ? '进行中' : '即将开始'}
              </span>
            </div>
            <h3 className="font-display font-bold text-lg mb-2">{tournament.name}</h3>
            <p className="text-textSecondary text-sm mb-3 line-clamp-2">{tournament.description}</p>
            <div className="flex items-center gap-4 text-xs text-textSecondary">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {tournament.startDate}
              </span>
              <span className="flex items-center gap-1">
                <Users size={14} />
                42,910 战队
              </span>
            </div>
          </button>
        ))}
      </section>

      <section className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0">
          <img 
            src={selectedTournament.bannerUrl} 
            alt={selectedTournament.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bgDark via-bgDark/80 to-transparent"></div>
        </div>
        <div className="relative p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-red-500/20 text-red-500 text-xs font-bold rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                  LIVE
                </span>
              </div>
              <h2 className="font-display text-3xl lg:text-5xl font-bold text-textPrimary mb-4">
                {selectedTournament.name}
              </h2>
              <p className="text-textSecondary mb-6 max-w-xl">{selectedTournament.description}</p>
              <div className="flex gap-4">
                <button 
                  onClick={handleWatchLive}
                  className="btn-primary flex items-center gap-2"
                >
                  <Play size={20} />
                  观看直播
                </button>
                <button className="btn-secondary flex items-center gap-2">
                  进入赛事
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="text-center">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-4xl font-display font-bold text-primary">13</span>
                  <span className="text-4xl font-display font-bold text-textSecondary">:</span>
                  <span className="text-4xl font-display font-bold text-secondary">9</span>
                </div>
                <p className="text-textSecondary text-sm">VANGUARD vs PHANTOM</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-2 bg-primary/20 rounded-full flex items-center justify-center">
                  <Clock size={32} className="text-primary" />
                </div>
                <p className="text-textSecondary text-sm">BO5 决赛</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <Trophy size={20} className="text-primary" />
              赛事对阵图
            </h3>
            <div className="p-6">
              <div className="flex flex-col items-center">
                <div className="w-full max-w-md">
                  <div className="grid grid-cols-4 gap-4">
                    {tournamentMatches.map((match, index) => (
                      <div 
                        key={match.id}
                        className={`p-3 rounded-lg text-center ${
                          match.status === 'completed' 
                            ? 'bg-green-500/10 border border-green-500/30' 
                            : match.status === 'live'
                            ? 'bg-red-500/10 border border-red-500/30'
                            : 'bg-bgDark'
                        }`}
                      >
                        <p className={`font-bold text-sm mb-1 ${
                          match.status === 'live' ? 'text-red-500' : 'text-textPrimary'
                        }`}>
                          {match.teamA}
                        </p>
                        {match.status === 'completed' ? (
                          <p className="text-xs text-textSecondary">
                            {match.scoreA}-{match.scoreB}
                          </p>
                        ) : match.status === 'live' ? (
                          <span className="text-xs text-red-500 font-bold">LIVE</span>
                        ) : (
                          <p className="text-xs text-textSecondary">vs {match.teamB}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-4 mt-6">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-primary/20 rounded-xl flex items-center justify-center mb-2">
                        <span className="text-2xl font-display font-bold text-primary">SEMIs</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="w-24 h-24 bg-secondary/20 rounded-xl flex items-center justify-center mb-2">
                        <span className="text-xl font-display font-bold text-secondary">FINAL</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">赛事统计</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-bgDark rounded-lg p-4 text-center">
                <p className="text-3xl font-display font-bold text-primary">$125,000</p>
                <p className="text-textSecondary text-xs">总奖金池</p>
              </div>
              <div className="bg-bgDark rounded-lg p-4 text-center">
                <p className="text-3xl font-display font-bold text-secondary">4.2M</p>
                <p className="text-textSecondary text-xs">总观看人次</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-textSecondary">VANGUARD 胜率</span>
                  <span className="text-primary font-medium">62%</span>
                </div>
                <div className="h-2 bg-bgDark rounded-full overflow-hidden">
                  <div className="h-full w-[62%] bg-primary"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-textSecondary">PHANTOM 胜率</span>
                  <span className="text-secondary font-medium">58%</span>
                </div>
                <div className="h-2 bg-bgDark rounded-full overflow-hidden">
                  <div className="h-full w-[58%] bg-secondary"></div>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <h3 className="font-display font-bold text-lg mb-4">热门资讯</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-bgDark rounded-lg cursor-pointer hover:bg-hover transition-colors">
                <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy size={24} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm mb-1">VANGUARD 晋级决赛</p>
                  <p className="text-textSecondary text-xs">刚刚更新</p>
                </div>
                <ChevronRight size={16} className="text-textSecondary flex-shrink-0" />
              </div>
              <div className="flex items-start gap-3 p-3 bg-bgDark rounded-lg cursor-pointer hover:bg-hover transition-colors">
                <div className="w-16 h-16 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users size={24} className="text-secondary" />
                </div>
                <div>
                  <p className="font-medium text-sm mb-1">新战队加入赛事</p>
                  <p className="text-textSecondary text-xs">2小时前</p>
                </div>
                <ChevronRight size={16} className="text-textSecondary flex-shrink-0" />
              </div>
              <div className="flex items-start gap-3 p-3 bg-bgDark rounded-lg cursor-pointer hover:bg-hover transition-colors">
                <div className="w-16 h-16 bg-borderColor rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar size={24} className="text-textSecondary" />
                </div>
                <div>
                  <p className="font-medium text-sm mb-1">下一轮赛程公布</p>
                  <p className="text-textSecondary text-xs">5小时前</p>
                </div>
                <ChevronRight size={16} className="text-textSecondary flex-shrink-0" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
