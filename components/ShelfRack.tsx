'use client';

import { useState } from 'react';
import BottleCard from './BottleCard';
import BottleModal from './BottleModal';
import { Bottle } from '@/lib/bottles';

interface ShelfRackProps {
  bottles: Bottle[];
}

export default function ShelfRack({ bottles }: ShelfRackProps) {
  const [selectedBottle, setSelectedBottle] = useState<Bottle | null>(null);

  return (
    <>
      <section className="shelf-unit" aria-label="Bottle collection shelf">
        <div className="shelf-grid">
          {bottles.map((bottle, i) => (
            <div key={bottle.id} className="shelf-cell">
              <BottleCard
                bottle={bottle}
                onClick={setSelectedBottle}
                style={{ animationDelay: `${i * 0.06}s` }}
              />
            </div>
          ))}
        </div>
      </section>

      <BottleModal
        bottle={selectedBottle}
        onClose={() => setSelectedBottle(null)}
      />
    </>
  );
}
