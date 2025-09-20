"use client";

import React, { useState, useMemo, useEffect } from 'react';
import {
  forecastData,
  products,
  locations,
  timeframes,
  ForecastDataPoint,
} from '@/lib/data';
import { diseaseData, Disease } from '@/lib/disease-data';
import { Filters } from '@/components/dashboard/filters';
import { DemandForecastChart } from '@/components/dashboard/demand-forecast-chart';
import { ProductDetails } from '@/components/dashboard/product-details';
import { ProductAvailability } from '@/components/dashboard/product-availability';

export default function DashboardPage() {
  const [selectedDiseaseId, setSelectedDiseaseId] = useState(diseaseData[0].id);
  const [selectedProductType, setSelectedProductType] = useState<'Pharma' | 'AYUSH'>('Pharma');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState(locations[0].id);
  const [selectedTimeframe, setSelectedTimeframe] = useState(timeframes[0].id);

  const selectedDisease = useMemo(() => {
    return diseaseData.find((d) => d.id === selectedDiseaseId);
  }, [selectedDiseaseId]);

  const availableProducts = useMemo(() => {
    if (!selectedDisease) return [];
    const treatmentProducts = selectedDisease.treatments
      .filter(t => t.type === selectedProductType)
      .map(t => products.find(p => p.id === t.productId))
      .filter((p): p is NonNullable<typeof p> => !!p);
    return treatmentProducts;
  }, [selectedDisease, selectedProductType]);
  
  useEffect(() => {
    if (availableProducts.length > 0) {
      setSelectedProductId(availableProducts[0].id);
    } else {
      setSelectedProductId('');
    }
  }, [availableProducts]);


  const filteredData = useMemo(() => {
    if (!selectedProductId) return [];
    return forecastData.filter(
      (d) =>
        d.product === selectedProductId && d.location === selectedLocation
    );
  }, [selectedProductId, selectedLocation]);

  const selectedProduct = useMemo(() => {
    return products.find(p => p.id === selectedProductId);
  }, [selectedProductId]);

  const selectedTreatment = useMemo(() => {
    return selectedDisease?.treatments.find(t => t.productId === selectedProductId);
  }, [selectedDisease, selectedProductId]);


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
          selectedDiseaseId={selectedDiseaseId}
          setSelectedDiseaseId={setSelectedDiseaseId}
          selectedProductType={selectedProductType}
          setSelectedProductType={setSelectedProductType}
          availableProducts={availableProducts}
          selectedProductId={selectedProductId}
          setSelectedProductId={setSelectedProductId}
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
            <ProductDetails product={selectedProduct} treatment={selectedTreatment} />
            <ProductAvailability product={selectedProduct} />
          </div>
        </div>
      </main>
    </div>
  );
}
