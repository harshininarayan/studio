"use client";

import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ReportsPage() {
    const { toast } = useToast();

    const handleGenerateReport = () => {
        toast({
            title: "Report Generation",
            description: "Your report is being generated and will be available for download shortly.",
        });
        // In a real application, this would trigger a background job.
    };

    const handleExportCSV = () => {
        toast({
            title: "CSV Export",
            description: "Your data is being exported and will download automatically.",
        });
         // In a real application, this would fetch data and create a CSV file.
    };

  return (
    <div className="flex flex-col min-h-full">
      <header className="p-4 sm:p-6 border-b">
        <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Generate and download reports based on your forecast data.
        </p>
      </header>
      <main className="flex-1 p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Download Center</CardTitle>
            <CardDescription>
              Generate custom reports or export raw data in CSV format.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button onClick={handleGenerateReport}>
              <Download className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
             <Button variant="outline" onClick={handleExportCSV}>
               <Download className="mr-2 h-4 w-4" />
              Export to CSV
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
