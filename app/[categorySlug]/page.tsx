import { permanentRedirect } from 'next/navigation';
import { createStaticClient } from '@/lib/supabase/server';

interface Props {
  params: Promise<{ categorySlug: string }>;
}

export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data: categories } = await supabase
    .from('categories')
    .select('slug');

  const params = (categories || []).map((category) => ({
    categorySlug: category.slug,
  }));
  return params.length > 0 ? params : [{ categorySlug: 'abstract' }];
}

export default async function Page({ params }: Props) {
  const { categorySlug } = await params;
  permanentRedirect(`/categories/${categorySlug}`);
}

