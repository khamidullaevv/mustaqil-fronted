import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getTopics } from '@/lib/api';
import { Topic } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/auth-context';
import Link from 'next/link';

export default function SubjectTopicsPage({
  params,
}: {
  params: { slug: string };
}) {
  const router = useRouter();
  const { locale } = router;
  const { data, isLoading, isError } = useQuery({
    queryKey: ['topics', params.slug],
    queryFn: () => getTopics(params.slug),
    staleTime: 60 * 1000,
  });

  const { isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className='p-6'>
        <div className='h-6 bg-zinc-200 rounded my-2' />
        <div className='h-6 bg-zinc-200 rounded my-2' />
        <div className='h-6 bg-zinc-200 rounded' />
      </div>
    );
  );

  if (isError || !data) {
    return (
      <div className='p-6 text-center text-destructive'>
        <h2>Subject not found</h2>
        <p>The subject topics could not be loaded.</p>
      </div>
    );
  }

  const subjectName = data.subject_name || params.slug;
  const topics = data.topics || [];

  return (
    <div className='p-6 max-w-2xl'>
      <Link
        href={\`/\${locale}/subjects\`}
        className='inline-flex items-center gap-2 text-sm text-primary hover:text-primary-foreground mb-6'
      >
        <svg
          width='1em'
          height='1em'
          viewBox='0 0 24 24'
          fill='currentColor'
          fillRule='evenodd'
        >
          <path d='M10 12a2 2 0 100-4 2 2 0 010 4zm-7 4a2 2 0 102-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4zm7-4a2 2 0 112-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2zM2 2a2 2 0 002 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 002-2H2zm10 10a2 2 0 112-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2a2 2 0 00-2-2H5z' fill='currentColor' clipRule='evenodd' />
        </svg>
        Back to subjects
      </Link>

      <h1 className='text-2xl font-bold mb-6'>{subjectName}</h1>

      {isAuthenticated && !isError && data ? (
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {topics.map((topic) => (
            <Card key={topic.id} className='p-4'>
              <CardHeader>
                <CardTitle className='text-lg'>{topic.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='flex items-center gap-2'>
                  <Badge variant='secondary' className='text-xs'>
                    {topic.question_count} questions
                  </Badge>
                  <span>Order: {topic.order}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className='text-center text-zinc-600'>
          <p>No topics found</p>
        </div>
      )}
    </div>
  );
}
ENDFILE