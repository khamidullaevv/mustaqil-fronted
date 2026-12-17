import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getSubjects } from '@/lib/api';
import { Subject } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/context/auth-context';

export function generateStaticParams() {
  return [{ locale: 'uz' }, { locale: 'ru' }, { locale: 'en' }];
}

export default function SubjectsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['subjects'],
    queryFn: () => getSubjects(),
    staleTime: 60 * 1000,
  });

  const { isAuthenticated } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className='grid grid-cols-1 gap-4 py-8 max-w-2xl mx-auto'>
        <div className='col-span-2 col-span-3 col-span-4 h-64 bg-zinc-200 rounded-xl animate-bounce' />
        <div className='col-span-2 col-span-3 col-span-4 h-64 bg-zinc-200 rounded-xl animate-bounce' />
        <div className='col-span-2 col-span-3 col-span-4 h-64 bg-zinc-200 rounded-xl animate-bounce' />
      </div>
    );
  }

  if (isError) {
    return (
      <div className='p-6 text-center text-destructive'>
        <p>Failed to load subjects</p>
      </div>
    );
  }

  const subjects = data?.subjects || [];

  if (!subjects.length) {
    return (
      <div className='p-6 text-center'>
        <p className='text-zinc-600'>No subjects available yet</p>
        <p className='text-sm text-zinc-500'>Answer your first question to see subjects</p>
      </div>
    );
  )

  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 py-8 max-w-3xl mx-auto'>
      {subjects.map((subject) => (
        <Link
          key={subject.id}
          href={\/\/topics/\}
          className='group rounded-xl bg-card border border-border p-4 hover:bg-accent/5 transition-colors'
        >
          <CardHeader>
            <CardTitle className='text-lg'>{subject.name}</CardTitle>
          </CardHeader>
          <CardContent className='space-y-2'>
            <p className='text-sm text-zinc-600'>{subject.description}</p>
            <div className='flex items-center gap-2'>
              <Badge variant='secondary' className='text-xs'>
                {subject.topic_count} topics
              </Badge>
              <Button variant='outline' size='sm' className='flex-1'>
                Select
              </Button>
              <a
                href={\/\/topics/\}
                className='text-sm text-primary hover:text-primary-foreground'
              >
                View topics
              </a>
            </div>
          </CardContent>
        </Link>
      ))}
    </div>
  );
}
