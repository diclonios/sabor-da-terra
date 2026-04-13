import { X, Camera, Barcode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddProductModal({ isOpen, onClose }: AddProductModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-border px-4 py-4 flex items-center justify-between">
              <h3 className="text-foreground">Entrada de Mercadoria</h3>
              <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button className="p-6 border-2 border-dashed border-[#2D5A27] rounded-xl flex flex-col items-center gap-2 text-[#2D5A27] hover:bg-[#2D5A27]/5 transition-colors">
                  <Barcode className="w-8 h-8" />
                  <span>Código de Barras</span>
                </button>
                <button className="p-6 border-2 border-dashed border-[#FF8C00] rounded-xl flex flex-col items-center gap-2 text-[#FF8C00] hover:bg-[#FF8C00]/5 transition-colors">
                  <Camera className="w-8 h-8" />
                  <span>Foto</span>
                </button>
              </div>

              <div>
                <label className="block mb-2 text-foreground">Nome do Produto</label>
                <input
                  type="text"
                  placeholder="Ex: Tomate Cereja"
                  className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-[#2D5A27] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-2 text-foreground">Quantidade</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-[#2D5A27] transition-colors"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-foreground">Unidade</label>
                  <select className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-[#2D5A27] transition-colors">
                    <option>Kg</option>
                    <option>Unidade</option>
                    <option>Maço</option>
                    <option>Caixa</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-2 text-foreground">Categoria</label>
                <select className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-[#2D5A27] transition-colors">
                  <option>Frutas</option>
                  <option>Legumes</option>
                  <option>Verduras</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-foreground">Data de Colheita/Recebimento</label>
                <input
                  type="date"
                  className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-[#2D5A27] transition-colors"
                />
              </div>

              <button className="w-full bg-[#2D5A27] text-white rounded-xl py-4 hover:bg-[#1a3318] transition-colors">
                Adicionar ao Estoque
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
