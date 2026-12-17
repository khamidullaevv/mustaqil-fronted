'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ProgressCard() {
  return (
    <Card className="p-6">
      <CardHeader>
        <CardTitle>Progress</CardTitle>
      </CardHeader>
      <CardContent>Pending...</CardContent>
    </Card>
  );
}