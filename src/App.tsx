import { Routes, Route } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Modal } from '@/components/common/Modal';
import { Homepage } from '@/pages/Homepage';
import { Matchmaking } from '@/pages/Matchmaking';
import { Tournaments } from '@/pages/Tournaments';
import { PlayerProfile } from '@/pages/PlayerProfile';

function App() {
  return (
    <div className="min-h-screen bg-bgDark">
      <Sidebar />
      <div className="ml-20 lg:ml-56">
        <Header />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/matchmaking" element={<Matchmaking />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/profile" element={<PlayerProfile />} />
            <Route path="/profile/:id" element={<PlayerProfile />} />
          </Routes>
        </main>
      </div>
      <Modal />
    </div>
  );
}

export default App;
