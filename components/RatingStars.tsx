
import { Star } from 'lucide-react';
import React from 'react';

interface RatingStarsProps {
  avaliacao: number; // Valor de 1 a 5
}

export function RatingStars({ avaliacao }: RatingStarsProps) {
  return (
    <div className="flex items-center space-x-0.5">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <Star
            key={index}
            size={16}
            className={
              ratingValue <= avaliacao
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300'
            }
          />
        );
      })}
    </div>
  );
}