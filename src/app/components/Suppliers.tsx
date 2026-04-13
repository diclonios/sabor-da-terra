import { Phone, MapPin, Star } from 'lucide-react';

const suppliers = [
  { id: 1, name: 'Sítio Verde Vale', category: 'Verduras', rating: 4.8, phone: '(11) 98765-4321', location: 'Ibiúna, SP' },
  { id: 2, name: 'Frutaria São José', category: 'Frutas', rating: 4.9, phone: '(11) 97654-3210', location: 'Atibaia, SP' },
  { id: 3, name: 'Horta Orgânica', category: 'Verduras', rating: 4.7, phone: '(11) 96543-2109', location: 'Cotia, SP' },
  { id: 4, name: 'Pomar do Sul', category: 'Frutas', rating: 4.6, phone: '(11) 95432-1098', location: 'Piedade, SP' }
];

export function Suppliers() {
  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4">
      <div className="pt-6 pb-4">
        <h2 className="mb-1 text-foreground">Fornecedores</h2>
        <p className="text-muted-foreground">Parceiros de confiança</p>
      </div>

      <div className="space-y-3">
        {suppliers.map(supplier => (
          <div key={supplier.id} className="bg-white border border-border rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-foreground mb-1">{supplier.name}</h4>
                <div className="text-sm text-[#FF8C00]">{supplier.category}</div>
              </div>
              <div className="flex items-center gap-1 bg-[#2D5A27]/10 px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 fill-[#FF8C00] text-[#FF8C00]" />
                <span className="text-sm text-foreground">{supplier.rating}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-[#2D5A27]" />
                <span>{supplier.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-[#2D5A27]" />
                <span>{supplier.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
