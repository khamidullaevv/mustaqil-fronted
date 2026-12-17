'use client';

import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/auth-context';
import { getTodayTask } from '@/lib/api';
import { Question, AnswerOption } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function TodayTaskCard() {
  const { isAuthenticated } = useAuth();
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['today-task'],
    queryFn: () => getTodayTask(),
    enabled: isAuthenticated,
  });

  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  if (isLoading) {
    return (
      <Card className="p-6">
        <CardHeader>
          <CardTitle>Today's Task</CardTitle>
        </CardHeader>
        <div className="h-6 bg-zinc-200 rounded my-2" />
        <div className="h-6 bg-zinc-200 rounded my-2" />
        <div className="h-6 bg-zinc-200 rounded" />
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-6 bg-destructive/10 text-destructive">
        <CardHeader>
          <CardTitle>Error</CardTitle>
        </CardHeader>
        <CardContent>{error instanceof Error ? error.message : 'Failed to load task'}</CardContent>
      </Card>
    );
  }

  if (!data || !data.question) {
    return (
      <Card className="p-6 text-center">
        <CardHeader>
          <CardTitle>Today's Task</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-600">No questions available yet</p>
        </CardContent>
      </Card>
    );
  }

  const { id, text, difficulty, topic_name, subject_name, options } = data.question;

  return (
    <Card className="p-6">
      <CardHeader>
        <CardTitle>Today's Task</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs rounded bg-zinc-200 px-2 py-1">
            {difficulty}
          </span>
          <span className="text-zinc-600 text-sm">
            {topic_name} • {subject_name}
          </span>
        </div>

        <p className="text-lg">{text}</p>

        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-2 rounded-lg border border-zinc-300 p-2 cursor-pointer select-none"
              style={{
                background:
                  selectedOption === option.id
                    ? 'var(--primary)'
                    : 'transparent',
                color:
                  selectedOption === option.id
                    ? 'var(--primary-foreground)'
                    : 'var(--foreground)',
              }}
            >
              <input
                type="radio"
                name="task-option"
                value={option.id}
                checked={selectedOption === option.id}
                onChange={() => setSelectedOption(option.id)}
                className="hidden"
              />
              <span>{option.text}</span>
            </label>
          ))}
        </div>

        <div className="mt-4">
          <Button
            disabled={selectedOption === null}
            onClick={() => {
              // TODO: call completeTask(selectedOption)
              alert(`Submitted option ${selectedOption}`);
            }}
          >
            Submit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}