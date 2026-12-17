'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { getProgress } from '@/lib/api';
import type { ProgressResponse } from '@/lib/types';

export function ProgressCard() {
  const { isAuthenticated } = useAuth();
  const [progress, setProgress] = useState<ProgressResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    getProgress().then((data) => {
      setProgress(data);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <Card className="p-6">
        <CardHeader>
          <CardTitle>Progress</CardTitle>
        </CardHeader>
        <div className="h-6 bg-zinc-200 rounded my-2" />
        <div className="h-6 bg-zinc-200 rounded" />
      </Card>
    );
  };

  if (!progress) {
    return (
      <Card className="p-6 text-center">
        <CardHeader>
          <CardTitle>Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-600">Answer your first question to see progress</p>
        </CardContent>
      </Card>
    );
  };

  const { overall_accuracy, total_attempts, total_correct } = progress;

  return (
    <Card className="p-6">
      <CardHeader>
        <CardTitle>Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          <p className="text-sm text-zinc-600">Overall accuracy</p>
          <Progress value={overall_accuracy} className="my-2" />
          <p className="text-lg font-medium">
            {Math.round(overall_accuracy)}%
          </p>
        </div>

        <div>
          <p className="text-sm text-zinc-600">
            {total_attempts} attempts
          </p>
          <p className="text-sm text-zinc-600">
            {total_correct} correct
          </p>
        </div>
      </CardContent>
    </Card>
  );
}