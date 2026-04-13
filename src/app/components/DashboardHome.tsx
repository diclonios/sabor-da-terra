import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp } from 'lucide-react';

const categoryData = [
  { name: 'Frutas', value: 45, color: '#FF8C00' },
  { name: 'Legumes', value: 30, color: '#2D5A27' },
  { name: 'Verduras', value: 25, color: '#7CB342' }
];

const alerts = [
  { id: 1, product: 'Alface Crespa', quantity: '15 maços', daysLeft: 1 },
  { id: 2, product: 'Tomate Cereja', quantity: '8kg', daysLeft: 2 },
  { id: 3, product: 'Banana Prata', quantity: '12kg', daysLeft: 2 }
];

export function DashboardHome() {
  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4">
      <div className="pt-6 pb-4">
        <h1 className="text-[#2D5A27] mb-1">Sabor da Terra</h1>
        <p className="text-muted-foreground">Gestão de Estoque</p>
      </div>

      <div className="bg-gradient-to-br from-[#2D5A27] to-[#1a3318] rounded-2xl p-6 mb-6">
        <div className="text-white/70 mb-1">Valor Total em Estoque</div>
        <div className="text-white text-[2.5rem] leading-none mb-2">R$ 12.847,50</div>
        <div className="flex items-center gap-2 text-white/90">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm">+8% vs. semana anterior</span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="mb-3 text-foreground">Validade Próxima</h3>
        <div className="space-y-2">
          {alerts.map(alert => (
            <div key={alert.id} className="bg-[#FFF4E6] border border-[#FF8C00]/20 rounded-xl p-4 flex items-start gap-3">
              <div className="bg-[#FF8C00] rounded-full p-1.5 mt-0.5">
                <AlertCircle className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-foreground">{alert.product}</div>
                <div className="text-sm text-muted-foreground">{alert.quantity}</div>
              </div>
              <div className="text-[#FF8C00] text-sm whitespace-nowrap">
                {alert.daysLeft}d
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-foreground">Distribuição por Categoria</h3>
        <div className="bg-white rounded-2xl border border-border p-6">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {categoryData.map(cat => (
              <div key={cat.name} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm text-muted-foreground">{cat.name}</span>
                </div>
                <div className="text-foreground">{cat.value}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
