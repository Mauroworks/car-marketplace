import BottomNav from './BottomNav';
import Navbar from './Navbar';

export default function AppLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container page-margin py-4 flex-grow">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}