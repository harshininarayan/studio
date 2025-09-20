
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { diseaseData, Disease } from '@/lib/disease-data';
import { Pill, Leaf } from 'lucide-react';

export default function DiseaseInfoPage() {
  return (
    <div className="flex flex-col min-h-full">
      <header className="p-4 sm:p-6 border-b">
        <h1 className="text-2xl font-bold tracking-tight">Disease Information</h1>
        <p className="text-muted-foreground">
          Treatment options for common ailments.
        </p>
      </header>
      <main className="flex-1 p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {diseaseData.map((disease) => (
            <Card key={disease.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{disease.name}</CardTitle>
                <CardDescription>{disease.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  {disease.treatments.map((treatment, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-2 mb-1">
                        {treatment.type === 'Pharma' ? (
                          <Pill className="h-5 w-5 text-primary" />
                        ) : (
                          <Leaf className="h-5 w-5 text-green-600" />
                        )}
                        <h4 className="font-semibold">{treatment.type}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Medicine:</span> {treatment.medicine}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Cure Time:</span> {treatment.cureTime}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
