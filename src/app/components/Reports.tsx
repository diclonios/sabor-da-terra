import { TrendingDown, Package, AlertTriangle, DollarSign } from 'lucide-react';

const stats = [
  { label: 'Perda Mensal', value: 'R$ 284,50', change: '-12%', icon: TrendingDown, color: '#2D5A27' },
  { label: 'Itens em Estoque', value: '127', change: '+5%', icon: Package, color: '#FF8C00' },
  { label: 'Alertas Ativos', value: '8', change: '+2', icon: AlertTriangle, color: '#D32F2F' },
  { label: 'Vendas do Mês', value: 'R$ 18.450', change: '+18%', icon: DollarSign, color: '#2D5A27' }
];

const losses = [
  { product: 'Alface', quantity: '8 maços', reason: 'Vencimento', value: 'R$ 48,00', date: '10/04' },
  { product: 'Morango', quantity: '3kg', reason: 'Deterioração', value: 'R$ 87,00', date: '09/04' },
  { product: 'Tomate', quantity: '5kg', reason: 'Vencimento', value: 'R$ 35,00', date: '08/04' },
  { product: 'Mamão', quantity: '4 unid.', reason: 'Deterioração', value: 'R$ 32,00', date: '07/04' }
];

export function Reports() {
  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4">
      <div className="pt-6 pb-4">
        <h2 className="mb-1 text-foreground">Relatórios</h2>
        <p className="text-muted-foreground">Abril 2026</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <span className="text-xs text-[#2D5A27]">{stat.change}</span>
            </div>
            <div className="text-foreground mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="mb-3 text-foreground">Perdas Recentes</h3>
        <div className="space-y-2">
          {losses.map((loss, index) => (
            <div key={index} className="bg-white border border-border rounded-xl p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-foreground mb-0.5">{loss.product}</h4>
                  <div className="text-sm text-muted-foreground">{loss.quantity}</div>
                </div>
                <div className="text-right">
                  <div className="text-[#D32F2F]">{loss.value}</div>
                  <div className="text-xs text-muted-foreground">{loss.date}</div>
                </div>
              </div>
              <div className="inline-block px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                {loss.reason}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
