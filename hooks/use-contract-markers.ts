'use client';

import { useMemo } from 'react';
import type { OpenPosition } from '@/hooks/use-open-positions';
import { calculateContractMarkers, type ContractMarker } from '@/lib/chart-markers';

/**
 * Hook that computes chart contract markers from open positions.
 * These markers are passed to SmartCharts via the `contracts_array` prop
 * to render entry/exit spots and profit/loss labels on the chart when trades are placed.
 *
 * @param positions - Array of currently open positions from useOpenPositions hook
 * @param activeSymbol - The underlying symbol string of the currently active chart
 * @returns Array of ContractMarker objects for SmartCharts
 */
export function useContractMarkers(
  positions: OpenPosition[],
  activeSymbol: string | undefined
): ContractMarker[] {
  return useMemo(
    () => calculateContractMarkers(positions, activeSymbol),
    [positions, activeSymbol]
  );
}
