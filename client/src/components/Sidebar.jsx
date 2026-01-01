import { LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-white h-screen shadow-lg fixed left-0 top-0 hidden md:block z-10">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-vuexy-primary rounded-lg"></div>
        <h1 className="text-xl font-bold text-vuexy-text tracking-wide">BlackCoffer</h1>
      </div>
      
      <nav className="mt-6">
        <a href="#" className="flex items-center gap-3 px-6 py-3 bg-vuexy-primary/10 text-vuexy-primary border-r-4 border-vuexy-primary">
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
        </a>
      </nav>
    </div>
  );
};

export default Sidebar;