"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download } from 'lucide-react';
import { ForecastDataPoint } from '@/lib/data';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog"

type ReportGenerationProps = {
  data: ForecastDataPoint[];
};

export function ReportGeneration({ data }: ReportGenerationProps) {
  
  const exportToCSV = () => {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','), 
      ...data.map(row => 
        headers.map(fieldName => JSON.stringify(row[fieldName as keyof typeof row], (key, value) => value === null ? '' : value)).join(',')
      )
    ];
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'demand_forecast.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
        <CardDescription>Generate reports and export data.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col sm:flex-row gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="flex-1">
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Forecast Report</DialogTitle>
              <DialogDescription>
                A summary of the current demand forecast.
              </DialogDescription>
            </DialogHeader>
            <div className="prose prose-sm dark:prose-invert">
              <h4>Summary</h4>
              <p>This report provides a detailed analysis of the demand forecast based on the selected filters. The primary trends indicate a seasonal peak in winter, driven by flu outbreaks. The AI analysis has highlighted that weather patterns are a significant secondary driver.</p>
              <h4>Key Insights</h4>
              <ul>
                <li>Demand is projected to increase by 15% in Q4.</li>
                <li>Ashwagandha sales show a steady, non-seasonal growth.</li>
                <li>The Mumbai region shows the highest growth potential.</li>
              </ul>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Close</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button onClick={exportToCSV} className="flex-1">
          <Download className="mr-2 h-4 w-4" />
          Export to CSV
        </Button>
      </CardContent>
    </Card>
  );
}
