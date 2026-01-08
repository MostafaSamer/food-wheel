import { useState } from 'react';
import { Food } from '../types';
import './SpinWheel.css';

interface SpinWheelProps {
  foods: Food[];
  onSpinComplete?: (selectedFood: Food) => void;
}

export const SpinWheel = ({ foods, onSpinComplete }: SpinWheelProps) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (isSpinning || foods.length === 0) return;

    setIsSpinning(true);
    setSelectedFood(null);

    // Random rotation between 5-10 full rotations plus a random angle
    const randomRotation = 1800 + Math.random() * 1800;
    const finalRotation = rotation + randomRotation;
    
    setRotation(finalRotation);

    // Calculate which food was selected based on rotation
    setTimeout(() => {
      const normalizedRotation = finalRotation % 360;
      const segmentAngle = 360 / foods.length;
      const selectedIndex = Math.floor(
        (360 - normalizedRotation) / segmentAngle
      ) % foods.length;
      
      const selected = foods[selectedIndex];
      setSelectedFood(selected);
      setIsSpinning(false);
      
      if (onSpinComplete) {
        onSpinComplete(selected);
      }
    }, 3000);
  };

  const getSegmentColor = (index: number) => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
      '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
      '#F8B739', '#95A5A6', '#E74C3C', '#3498DB'
    ];
    return colors[index % colors.length];
  };

  const segmentAngle = foods.length > 0 ? 360 / foods.length : 0;
  const radius = 200;

  const createSegmentPath = (index: number) => {
    const startAngle = (segmentAngle * index - 90) * (Math.PI / 180);
    const endAngle = (segmentAngle * (index + 1) - 90) * (Math.PI / 180);
    
    const x1 = radius + radius * Math.cos(startAngle);
    const y1 = radius + radius * Math.sin(startAngle);
    const x2 = radius + radius * Math.cos(endAngle);
    const y2 = radius + radius * Math.sin(endAngle);
    
    const largeArcFlag = segmentAngle > 180 ? 1 : 0;
    
    return `M ${radius} ${radius} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  if (foods.length === 0) {
    return (
      <div className="spin-wheel-container">
        <div className="empty-wheel">
          <p>Add some food items to start spinning!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="spin-wheel-container">
      <div className="wheel-wrapper">
        <svg
          className="wheel"
          width="400"
          height="400"
          viewBox="0 0 400 400"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? 'transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
          }}
        >
          {foods.map((food, index) => (
            <g key={index}>
              <path
                d={createSegmentPath(index)}
                fill={getSegmentColor(index)}
                stroke="#333"
                strokeWidth="2"
              />
              <text
                x={radius + (radius * 0.6) * Math.cos((segmentAngle * index + segmentAngle / 2 - 90) * (Math.PI / 180))}
                y={radius + (radius * 0.6) * Math.sin((segmentAngle * index + segmentAngle / 2 - 90) * (Math.PI / 180))}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="16"
                fontWeight="bold"
                style={{
                  textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
                }}
              >
                {food.title}
              </text>
            </g>
          ))}
        </svg>
        <div className="wheel-pointer"></div>
      </div>
      
      <button
        className="spin-button"
        onClick={handleSpin}
        disabled={isSpinning || foods.length === 0}
      >
        {isSpinning ? 'Spinning...' : 'SPIN!'}
      </button>

      {selectedFood && !isSpinning && (
        <div className="result">
          <h2>🎉 Selected: {selectedFood.title}</h2>
          <p>Location: {selectedFood.location}</p>
          <p>Type: {selectedFood.type}</p>
        </div>
      )}
    </div>
  );
};

