import { useState } from 'react';
import { Home, Package, Users, BarChart3, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { DashboardHome } from './components/DashboardHome';
import { InventoryList } from './components/InventoryList';
import { Suppliers } from './components/Suppliers';
import { Reports } from './components/Reports';
import { AddProductModal } from './components/AddProductModal';

type Tab = 'home' | 'inventory' | 'suppliers' | 'reports';

const tabs = [
  { id: 'home' as Tab, label: 'Home', icon: Home },
  { id: 'inventory' as Tab, label: 'Estoque', icon: Package },
  { id: 'suppliers' as Tab, label: 'Fornecedores', icon: Users },
  { id: 'reports' as Tab, label: 'Relatórios', icon: BarChart3 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardHome />;
      case 'inventory':
        return <InventoryList />;
      case 'suppliers':
        return <Suppliers />;
      case 'reports':
        return <Reports />;
    }
  };

  return (
    <div className="size-full bg-[#FAFAFA] flex flex-col max-w-md mx-auto relative">
      {renderContent()}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-[#FF8C00] to-[#FF7A00] rounded-full shadow-lg flex items-center justify-center z-30"
      >
        <Plus className="w-6 h-6 text-white" />
      </motion.button>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-20 max-w-md mx-auto">
        <div className="flex items-center justify-around px-4 py-3">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center gap-1 py-1 px-3 relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#2D5A27]/10 rounded-xl"
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  />
                )}
                <Icon
                  className={`w-5 h-5 relative z-10 transition-colors ${
                    isActive ? 'text-[#2D5A27]' : 'text-muted-foreground'
                  }`}
                />
                <span
                  className={`text-xs relative z-10 transition-colors ${
                    isActive ? 'text-[#2D5A27]' : 'text-muted-foreground'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <AddProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}