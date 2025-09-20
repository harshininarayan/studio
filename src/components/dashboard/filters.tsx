"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { products as allProducts, locations, timeframes } from '@/lib/data';
import { diseaseData, Disease } from '@/lib/disease-data';
import { Pill, MapPin, CalendarDays, Leaf, Stethoscope, BriefcaseMedical } from 'lucide-react';
import type { Product } from '@/lib/data';

type FiltersProps = {
  selectedDiseaseId: string;
  setSelectedDiseaseId: (value: string) => void;
  selectedProductType: 'Pharma' | 'AYUSH';
  setSelectedProductType: (value: 'Pharma' | 'AYUSH') => void;
  availableProducts: Product[];
  selectedProductId: string;
  setSelectedProductId: (value: string) => void;
  selectedLocation: string;
  setSelectedLocation: (value: string) => void;
  selectedTimeframe: string;
  setSelectedTimeframe: (value: string) => void;
};

export function Filters({
  selectedDiseaseId,
  setSelectedDiseaseId,
  selectedProductType,
  setSelectedProductType,
  availableProducts,
  selectedProductId,
  setSelectedProductId,
  selectedLocation,
  setSelectedLocation,
  selectedTimeframe,
  setSelectedTimeframe,
}: FiltersProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-muted-foreground" />
            <Select value={selectedDiseaseId} onValueChange={setSelectedDiseaseId}>
              <SelectTrigger>
                <SelectValue placeholder="Select Disease" />
              </SelectTrigger>
              <SelectContent>
                {diseaseData.map((disease) => (
                  <SelectItem key={disease.id} value={disease.id}>
                    {disease.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
             <BriefcaseMedical className="h-5 w-5 text-muted-foreground" />
             <Select value={selectedProductType} onValueChange={(v) => setSelectedProductType(v as 'Pharma' | 'AYUSH')}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Pharma">Pharma</SelectItem>
                    <SelectItem value="AYUSH">AYUSH</SelectItem>
                </SelectContent>
              </Select>
          </div>

          <div className="flex items-center gap-2">
            {selectedProductType === 'Pharma' ? <Pill className="h-5 w-5 text-muted-foreground" /> : <Leaf className="h-5 w-5 text-muted-foreground" /> }
            <Select value={selectedProductId} onValueChange={setSelectedProductId} disabled={availableProducts.length === 0}>
              <SelectTrigger>
                <SelectValue placeholder="Select Product" />
              </SelectTrigger>
              <SelectContent>
                {availableProducts.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Select Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    {location.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger>
                <SelectValue placeholder="Select Timeframe" />
              </SelectTrigger>
              <SelectContent>
                {timeframes.map((timeframe) => (
                  <SelectItem key={timeframe.id} value={timeframe.id}>
                    {timeframe.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
