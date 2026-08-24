'use client';

import React, { useState } from 'react';
import { UNIT_CATEGORIES, convertUnit } from '@/lib/engines/unit-engine';
import { CopyButton } from '../shared/CopyButton';

interface UnitConverterMatrixProps {
  categoryId: string;
}

export function UnitConverterMatrix({ categoryId }: UnitConverterMatrixProps) {
  const category = UNIT_CATEGORIES[categoryId] || UNIT_CATEGORIES.calclength;
  const [values, setValues] = useState<Record<string, number>>(() => {
    return convertUnit(category.id, category.units[0].id, 1);
  });
  const [activeUnit, setActiveUnit] = useState<string>(category.units[0].id);

  const handleInputChange = (unitId: string, valStr: string) => {
    setActiveUnit(unitId);
    const num = parseFloat(valStr);
    if (isNaN(num)) {
      setValues((prev) => ({ ...prev, [unitId]: 0 }));
      return;
    }
    const newValues = convertUnit(category.id, unitId, num);
    setValues(newValues);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {category.units.map((unit) => {
          const val = values[unit.id] !== undefined ? values[unit.id] : 0;
          const displayVal = Number.isInteger(val)
            ? String(val)
            : Math.abs(val) < 0.000001 || Math.abs(val) > 1000000000
            ? val.toExponential(4)
            : String(Number(val.toFixed(6)));

          return (
            <div
              key={unit.id}
              className={`p-4 rounded-2xl border transition-all ${
                activeUnit === unit.id
                  ? 'bg-primary/5 border-primary/40 shadow-sm'
                  : 'bg-card border-border hover:border-border/80'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-foreground">
                  {unit.name} ({unit.symbol})
                </span>
                <CopyButton text={displayVal} />
              </div>
              <input
                type="number"
                step="any"
                value={displayVal}
                onChange={(e) => handleInputChange(unit.id, e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted/40 border border-border font-mono text-sm text-foreground focus:outline-none focus:border-primary"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
