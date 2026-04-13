type Freshness = 'good' | 'medium' | 'warning';

interface Product {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  entryDate: string;
  freshness: Freshness;
  image: string;
}

const freshnessConfig = {
  good: { color: '#2D5A27', bg: '#E8F5E9', label: 'Fresco' },
  medium: { color: '#FF8C00', bg: '#FFF4E6', label: 'Atenção' },
  warning: { color: '#D32F2F', bg: '#FFEBEE', label: 'Urgente' }
};

export function ProductCard({ product }: { product: Product }) {
  const config = freshnessConfig[product.freshness];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    return `${day}/${month}`;
  };

  return (
    <div className="bg-white border border-border rounded-xl p-4 flex items-center gap-4">
      <div className="w-16 h-16 bg-gradient-to-br from-[#2D5A27]/10 to-[#FF8C00]/10 rounded-xl flex items-center justify-center text-3xl">
        {product.image}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="text-foreground truncate">{product.name}</h4>
          <div
            className="px-2 py-0.5 rounded-full text-xs whitespace-nowrap"
            style={{ backgroundColor: config.bg, color: config.color }}
          >
            {config.label}
          </div>
        </div>

        <div className="text-sm text-muted-foreground mb-2">{product.category}</div>

        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="text-foreground">{product.quantity}</span>
            <span className="text-muted-foreground ml-1">{product.unit}</span>
          </div>
          <div className="text-muted-foreground">
            Entrada: {formatDate(product.entryDate)}
          </div>
        </div>
      </div>
    </div>
  );
}
