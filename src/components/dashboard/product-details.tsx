"use client";

import React, { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { handleGetSideEffectInformation } from '@/app/actions';
import { Loader2, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { Product } from '@/lib/data';
import type { Treatment } from '@/lib/disease-data';

type ProductDetailsProps = {
  product?: Product;
  treatment?: Treatment;
};

export function ProductDetails({ product, treatment }: ProductDetailsProps) {
  const [isPending, startTransition] = useTransition();
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userChars, setUserChars] = useState('Healthy 30-year-old');

  const onIdentifySideEffects = () => {
    if (!product) return;
    startTransition(async () => {
      setError(null);
      setAiResult(null);
      const result = await handleGetSideEffectInformation({
        productName: product.name,
        userCharacteristics: userChars,
      });
      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setAiResult(result.data.sideEffects);
      }
    });
  };

  if (!product || !treatment) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Please select a product to see details.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product & Side Effect Details</CardTitle>
        <CardDescription>
          Information about the selected product and potential side effects.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold">{product.name}</h4>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Estimated Cure Time:</span> {treatment.cureTime}
          </p>
        </div>
        
        <div className="space-y-2">
            <Label htmlFor="user-chars">Your characteristics (e.g. age, conditions)</Label>
            <Textarea 
              id="user-chars"
              placeholder="e.g. 45-year-old with high blood pressure"
              value={userChars}
              onChange={(e) => setUserChars(e.target.value)}
            />
        </div>

        <div className="space-y-2">
          <Button onClick={onIdentifySideEffects} disabled={isPending} className="w-full">
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Zap className="mr-2 h-4 w-4" />
            )}
            Analyze Potential Side Effects
          </Button>

          {aiResult && !isPending && (
            <Alert>
              <Zap className="h-4 w-4" />
              <AlertTitle>AI-Powered Analysis</AlertTitle>
              <AlertDescription>
                {aiResult}
              </AlertDescription>
            </Alert>
          )}

          {error && !isPending && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
