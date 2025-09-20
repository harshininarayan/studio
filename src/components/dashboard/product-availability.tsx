"use client";

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Store, ExternalLink } from 'lucide-react';
import type { Product } from '@/lib/data';

type ProductAvailabilityProps = {
  product?: Product;
};

export function ProductAvailability({ product }: ProductAvailabilityProps) {
  const [availabilityOption, setAvailabilityOption] = useState('nearby');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleAction = () => {
    if (!product) return;

    if (availabilityOption === 'amazon') {
      window.open(`https://www.amazon.com/s?k=${encodeURIComponent(product.name)}`, '_blank');
    } else {
      setIsSearching(true);
      setSearchResult(null);
      // Simulate API call to find nearby stores
      setTimeout(() => {
        setIsSearching(false);
        setSearchResult('No physical stores found in your area. Please try purchasing online.');
      }, 2000);
    }
  };

  if (!product) {
    return null; // Don't show the card if no product is selected
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Availability</CardTitle>
        <CardDescription>Find where to get this product.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup value={availabilityOption} onValueChange={setAvailabilityOption}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="nearby" id="nearby" />
            <Label htmlFor="nearby">Find in a nearby store</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="amazon" id="amazon" />
            <Label htmlFor="amazon">Buy on Amazon</Label>
          </div>
        </RadioGroup>

        <Button onClick={handleAction} disabled={isSearching} className="w-full">
          {isSearching ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            availabilityOption === 'nearby' ? <Store className="mr-2 h-4 w-4" /> : <ExternalLink className="mr-2 h-4 w-4" />
          )}
          {availabilityOption === 'nearby' ? 'Find Stores' : 'Go to Amazon'}
        </Button>

        {isSearching && (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <span className="ml-2">Searching for nearby stores...</span>
          </div>
        )}
        
        {searchResult && !isSearching && (
          <Alert>
            <Store className="h-4 w-4" />
            <AlertTitle>Store Search Result</AlertTitle>
            <AlertDescription>{searchResult}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
