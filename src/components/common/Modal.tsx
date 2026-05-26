import { X, Play, Monitor } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

export function Modal() {
  const { isModalOpen, modalContent, closeModal } = useGameStore();

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal}></div>
      <div className="relative bg-bgCard border border-borderColor rounded-2xl w-full max-w-4xl overflow-hidden animate-slide-up">
        <div className="flex items-center justify-between p-4 border-b border-borderColor">
          <h3 className="font-display font-bold text-lg">
            {modalContent === 'live' ? '赛事直播' : 
             modalContent === 'match' ? '对局详情' :
             modalContent === 'item' ? '饰品详情' : '资讯详情'}
          </h3>
          <button onClick={closeModal} className="p-2 hover:bg-hover rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          {modalContent === 'live' && (
            <div className="space-y-4">
              <div className="relative aspect-video bg-bgDark rounded-xl overflow-hidden">
                <img 
                  src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20esports%20live%20stream%20dark%20theme&image_size=landscape_16_9" 
                  alt="Live Stream"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                    LIVE
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Play size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">VANGUARD vs PHANTOM</p>
                      <p className="text-textSecondary text-sm">VANGUARD MASTERS 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xl font-display font-bold text-primary">13</p>
                      <p className="text-textSecondary text-xs">VANGUARD</p>
                    </div>
                    <span className="text-2xl font-bold text-textSecondary">:</span>
                    <div className="text-center">
                      <p className="text-xl font-display font-bold text-secondary">9</p>
                      <p className="text-textSecondary text-xs">PHANTOM</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-bgDark rounded-xl p-4 text-center">
                  <p className="text-2xl font-display font-bold text-primary">1.2M</p>
                  <p className="text-textSecondary text-sm">观看人数</p>
                </div>
                <div className="bg-bgDark rounded-xl p-4 text-center">
                  <p className="text-2xl font-display font-bold text-secondary">45ms</p>
                  <p className="text-textSecondary text-sm">延迟</p>
                </div>
                <div className="bg-bgDark rounded-xl p-4 text-center">
                  <p className="text-2xl font-display font-bold text-green-500">HD</p>
                  <p className="text-textSecondary text-sm">画质</p>
                </div>
              </div>

              <button className="w-full btn-primary flex items-center justify-center gap-2">
                <Monitor size={20} />
                全屏观看
              </button>
            </div>
          )}

          {modalContent === 'match' && (
            <div className="space-y-4">
              <div className="text-center py-8">
                <div className="text-4xl font-display font-bold mb-4">MATCH DETAILS</div>
                <p className="text-textSecondary">对局详情弹窗内容</p>
              </div>
            </div>
          )}

          {modalContent === 'item' && (
            <div className="space-y-4">
              <div className="text-center py-8">
                <div className="text-4xl font-display font-bold mb-4">ITEM DETAILS</div>
                <p className="text-textSecondary">饰品详情弹窗内容</p>
              </div>
            </div>
          )}

          {modalContent === 'news' && (
            <div className="space-y-4">
              <div className="text-center py-8">
                <div className="text-4xl font-display font-bold mb-4">NEWS DETAILS</div>
                <p className="text-textSecondary">资讯详情弹窗内容</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
