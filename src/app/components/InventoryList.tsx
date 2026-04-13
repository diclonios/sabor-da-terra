import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from './ProductCard';

const products = [
  { id: 1, name: 'Tomate Cereja', category: 'Legumes', quantity: 8, unit: 'kg', entryDate: '2026-04-10', freshness: 'medium', image: '🍅' },
  { id: 2, name: 'Alface Crespa', category: 'Verduras', quantity: 15, unit: 'maços', entryDate: '2026-04-12', freshness: 'warning', image: '🥬' },
  { id: 3, name: 'Banana Prata', category: 'Frutas', quantity: 12, unit: 'kg', entryDate: '2026-04-11', freshness: 'medium', image: '🍌' },
  { id: 4, name: 'Cenoura', category: 'Legumes', quantity: 20, unit: 'kg', entryDate: '2026-04-09', freshness: 'good', image: '🥕' },
  { id: 5, name: 'Maçã Gala', category: 'Frutas', quantity: 18, unit: 'kg', entryDate: '2026-04-08', freshness: 'good', image: '🍎' },
  { id: 6, name: 'Brócolis', category: 'Verduras', quantity: 10, unit: 'unidades', entryDate: '2026-04-13', freshness: 'good', image: '🥦' },
  { id: 7, name: 'Laranja Pera', category: 'Frutas', quantity: 25, unit: 'kg', entryDate: '2026-04-07', freshness: 'good', image: '🍊' },
  { id: 8, name: 'Couve', category: 'Verduras', quantity: 12, unit: 'maços', entryDate: '2026-04-11', freshness: 'medium', image: '🥬' }
];

const filters = ['Mais Vendidos', 'Baixo Estoque', 'Vencendo Hoje'];

type Product = typeof products[0];

export function InventoryList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="sticky top-0 bg-background z-10 px-4 pt-6 pb-4">
        <h2 className="mb-4 text-foreground">Inventário</h2>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar produto..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-input-background border border-border rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#2D5A27] transition-colors"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeFilter === filter
                  ? 'bg-[#2D5A27] text-white'
                  : 'bg-muted text-foreground'
              }`}
            >
              {filter}
            </button>
          ))}
          <button className="px-4 py-2 rounded-lg bg-muted text-foreground flex items-center gap-2 whitespace-nowrap">
            <SlidersHorizontal className="w-4 h-4" />
            Filtros
          </button>
        </div>
      </div>

      <div className="px-4 space-y-3">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
