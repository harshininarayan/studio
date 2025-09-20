"use client";

import React, { useState, useTransition } from 'react';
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
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Zap } from 'lucide-react';
import { handleIdentifyKeyTrendDrivers } from '@/app/actions';
import type { IdentifyKeyTrendDriversOutput } from '@/ai/flows/identify-key-trend-drivers';
import { products, locations, timeframes } from '@/lib/data';

export default function TrendAnalysisPage() {
  const [isPending, startTransition] = useTransition();
  const [aiResult, setAiResult] = useState<IdentifyKeyTrendDriversOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [productName, setProductName] = useState(products[0].name);
  const [location, setLocation] = useState(locations[0].name);
  const [timeframe, setTimeframe] = useState(timeframes[0].name);
  const [weatherPatterns, setWeatherPatterns] = useState('Mild winters, hot summers.');
  const [diseaseOutbreaks, setDiseaseOutbreaks] = useState('Low incidence of flu in the last quarter.');
  const [seasonalVariations, setSeasonalVariations] = useState('Increased demand for allergy medication in spring.');

  const onIdentifyTrends = () => {
    startTransition(async () => {
      setError(null);
      setAiResult(null);
      const result = await handleIdentifyKeyTrendDrivers({
        productName,
        location,
        timeframe,
        weatherPatterns,
        diseaseOutbreaks,
        seasonalVariations,
      });
      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setAiResult(result.data);
      }
    });
  };

  return (
    <div className="flex flex-col min-h-full">
      <header className="p-4 sm:p-6 border-b">
        <h1 className="text-2xl font-bold tracking-tight">Trend Analysis</h1>
        <p className="text-muted-foreground">
          Use AI to identify key drivers behind demand forecasts.
        </p>
      </header>
      <main className="flex-1 p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Trend Input Data</CardTitle>
              <CardDescription>
                Provide data points for the AI to analyze.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="product">Product</Label>
                  <Select value={productName} onValueChange={setProductName}>
                    <SelectTrigger id="product">
                      <SelectValue placeholder="Select Product" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map((p) => (
                        <SelectItem key={p.id} value={p.name}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                   <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger id="location">
                      <SelectValue placeholder="Select Location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((l) => (
                        <SelectItem key={l.id} value={l.name}>
                          {l.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeframe">Timeframe</Label>
                   <Select value={timeframe} onValueChange={setTimeframe}>
                    <SelectTrigger id="timeframe">
                      <SelectValue placeholder="Select Timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeframes.map((t) => (
                        <SelectItem key={t.id} value={t.name}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weather">Weather Patterns</Label>
                <Textarea
                  id="weather"
                  placeholder="e.g., Unusually cold winter, heavy monsoon season."
                  value={weatherPatterns}
                  onChange={(e) => setWeatherPatterns(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="outbreaks">Disease Outbreaks</Label>
                <Textarea
                  id="outbreaks"
                  placeholder="e.g., High incidence of dengue fever, flu season started early."
                  value={diseaseOutbreaks}
                  onChange={(e) => setDiseaseOutbreaks(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seasonal">Seasonal Variations</Label>
                <Textarea
                  id="seasonal"
                  placeholder="e.g., High demand for cold remedies in winter, allergy products in spring."
                  value={seasonalVariations}
                  onChange={(e) => setSeasonalVariations(e.target.value)}
                />
              </div>
               <Button onClick={onIdentifyTrends} disabled={isPending} className="w-full">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Zap className="mr-2 h-4 w-4" />
                )}
                Identify Key Drivers with AI
              </Button>
            </CardContent>
          </Card>
          
          <div className="space-y-6">
              <Card>
                <CardHeader>
                    <CardTitle>AI Analysis</CardTitle>
                     <CardDescription>
                        The AI's analysis of the key trend drivers will appear here.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isPending && (
                         <div className="flex items-center justify-center p-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    )}
                    {aiResult && !isPending && (
                        <Alert>
                            <Zap className="h-4 w-4" />
                            <AlertTitle>Key Trend Drivers Summary</AlertTitle>
                            <AlertDescription>
                                {aiResult.keyTrendDrivers}
                            </AlertDescription>
                        </Alert>
                    )}
                     {error && !isPending && (
                        <Alert variant="destructive">
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                </CardContent>
              </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
