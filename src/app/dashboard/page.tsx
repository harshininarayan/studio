"use client";

import React, { useState, useMemo } from 'react';
import {
  forecastData,
  products,
  locations,
  timeframes,
  ForecastDataPoint,
} from '@/lib/data';
import { Filters } from '@/components/dashboard/filters';
import { DemandForecastChart } from '@/components/dashboard/demand-forecast-chart';
import { TrendDrivers } from '@/components/dashboard/trend-drivers';
import { ReportGeneration } from '@/components/dashboard/report-generation';

export default function DashboardPage() {
  const [selectedProduct, setSelectedProduct] = useState(products[0].id);
  const [selectedLocation, setSelectedLocation] = useState(locations[0].id);
  const [selectedTimeframe, setSelectedTimeframe] = useState(timeframes[0].id);

  const filteredData = useMemo(() => {
    return forecastData.filter(
      (d) =>
        d.product === selectedProduct && d.location === selectedLocation
    );
  }, [selectedProduct, selectedLocation]);

  return (
    <div className="flex flex-col min-h-full">
      <header className="p-4 sm:p-6 border-b">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Interactive demand forecasts for Pharma/AYUSH products.
        </p>
      </header>
      <main className="flex-1 p-4 sm:p-6 space-y-6">
        <Filters
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedTimeframe={selectedTimeframe}
          setSelectedTimeframe={setSelectedTimeframe}
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DemandForecastChart data={filteredData} />
          </div>
          <div className="space-y-6">
            <TrendDrivers productName={products.find(p => p.id === selectedProduct)?.name || ''} locationName={locations.find(l => l.id === selectedLocation)?.name || ''} timeframe={selectedTimeframe} />
            <ReportGeneration data={filteredData} />
          </div>
        </div>
      </main>
    </div>
  );
}
