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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { handleIdentifyKeyTrendDrivers } from '@/app/actions';
import { Loader2, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type TrendDriversProps = {
  productName: string;
  locationName: string;
  timeframe: string;
}

export function TrendDrivers({ productName, locationName, timeframe }: TrendDriversProps) {
  const [isPending, startTransition] = useTransition();
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const onIdentifyDrivers = () => {
    startTransition(async () => {
      setError(null);
      setAiResult(null);
      const result = await handleIdentifyKeyTrendDrivers({
        productName: productName,
        location: locationName,
        timeframe: timeframe,
        // Mock data for the prompt
        weatherPatterns: 'Average temperatures increasing by 2°C, increased rainfall in Q3.',
        diseaseOutbreaks: 'High incidence of flu in Q4, minor cold outbreaks in Q1.',
        seasonalVariations: 'Demand peaks in winter for cold/flu products, allergy product demand up in spring.',
      });
      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setAiResult(result.data.keyTrendDrivers);
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trend Drivers</CardTitle>
        <CardDescription>
          Underlying factors influencing demand.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>Seasonal Variations</AccordionTrigger>
            <AccordionContent>
              Peak demand for cold and flu remedies is observed during winter months (Q4, Q1). Allergy-related product sales rise in spring.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Disease Outbreaks</AccordionTrigger>
            <AccordionContent>
              A significant flu outbreak is anticipated in Q4, which will sharply increase demand for relevant products.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Weather Patterns</AccordionTrigger>
            <AccordionContent>
              Unusually cold winters may extend the flu season, while mild winters can dampen demand.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="space-y-2">
           <Button onClick={onIdentifyDrivers} disabled={isPending} className="w-full">
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Zap className="mr-2 h-4 w-4" />
            )}
            Identify Key Drivers with AI
          </Button>
          
          {aiResult && !isPending && (
            <Alert>
              <Zap className="h-4 w-4" />
              <AlertTitle>AI-Powered Insights</AlertTitle>
              <AlertDescription>
                {aiResult}
              </AlertDescription>
            </Alert>
          )}

          {error && !isPending && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          )}

        </div>
      </CardContent>
    </Card>
  );
}
