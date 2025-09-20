
"use client";

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { diseaseData, Disease } from '@/lib/disease-data';
import { Pill, Leaf } from 'lucide-react';

export default function DiseaseInfoPage() {
  const [selectedDiseaseId, setSelectedDiseaseId] = useState(diseaseData[0].id);

  const selectedDisease = diseaseData.find((d) => d.id === selectedDiseaseId);
  const pharmaTreatment = selectedDisease?.treatments.find(t => t.type === 'Pharma');
  const ayushTreatment = selectedDisease?.treatments.find(t => t.type === 'AYUSH');

  return (
    <div className="flex flex-col min-h-full">
      <header className="p-4 sm:p-6 border-b">
        <h1 className="text-2xl font-bold tracking-tight">
          Disease Treatment Information
        </h1>
        <p className="text-muted-foreground">
          Find treatment options for common ailments.
        </p>
      </header>
      <main className="flex-1 p-4 sm:p-6 space-y-6">
        <Card>
          <CardContent className="p-4">
            <Select onValueChange={setSelectedDiseaseId} defaultValue={selectedDiseaseId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a disease" />
              </SelectTrigger>
              <SelectContent>
                {diseaseData.map((disease) => (
                  <SelectItem key={disease.id} value={disease.id}>
                    {disease.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {selectedDisease && (
          <div>
            <div className="mb-4">
              <h2 className="text-xl font-semibold">{selectedDisease.name}</h2>
              <p className="text-muted-foreground">{selectedDisease.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pharmaTreatment && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Pill className="h-6 w-6 text-primary" />
                      Pharmaceutical Treatment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p>
                      <span className="font-semibold">Medicine:</span> {pharmaTreatment.medicine}
                    </p>
                    <p>
                       <span className="font-semibold">Estimated Cure Time:</span> {pharmaTreatment.cureTime}
                    </p>
                  </CardContent>
                </Card>
              )}
              {ayushTreatment && (
                 <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Leaf className="h-6 w-6 text-green-600" />
                       AYUSH Treatment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p>
                      <span className="font-semibold">Medicine:</span> {ayushTreatment.medicine}
                    </p>
                    <p>
                       <span className="font-semibold">Estimated Cure Time:</span> {ayushTreatment.cureTime}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
