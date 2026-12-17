'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function TodayTaskCard() {
  return (
    <Card className="p-6">
      <CardHeader>
        <CardTitle>Today's Task</CardTitle>
      </CardHeader>
      <CardContent>Pending...</CardContent>
    </Card>
  );
}