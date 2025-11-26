interface ProgressiveBlurProps {
  className?: string;
  direction: 'left' | 'right' | 'top' | 'bottom';
  blurIntensity?: number;
}

export function ProgressiveBlur({
  className = '',
  direction,
  blurIntensity = 1,
}: ProgressiveBlurProps) {
  const gradientDirections = {
    left: 'to right',
    right: 'to left',
    top: 'to bottom',
    bottom: 'to top',
  };

  const gradient = `linear-gradient(${gradientDirections[direction]}, rgba(0,0,0,${blurIntensity}) 0%, transparent 100%)`;

  return (
    <div
      className={className}
      style={{
        background: gradient,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    />
  );
}
