import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Zap } from 'lucide-react';
import { usePerformanceMode } from '../../hooks/usePerformanceMode';

export default function EffectsQualityToggle() {
  const { isLowPerformance, setLowPerformance } = usePerformanceMode();

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-3 shadow-lg glow-box-gold">
      <div className="flex items-center gap-3">
        <Zap className="text-secondary" size={20} />
        <Label htmlFor="performance-mode" className="text-sm cursor-pointer">
          Low Performance Mode
        </Label>
        <Switch
          id="performance-mode"
          checked={isLowPerformance}
          onCheckedChange={setLowPerformance}
        />
      </div>
    </div>
  );
}
