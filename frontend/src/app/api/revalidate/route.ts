import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const provided = request.headers.get('x-revalidate-secret');

  if (!secret || provided !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      tags?: string[];
    };
    const tags =
      Array.isArray(body.tags) && body.tags.length > 0
        ? body.tags
        : ['portfolio'];

    for (const tag of tags) {
      revalidateTag(tag, 'max');
    }
    revalidatePath('/', 'layout');

    return NextResponse.json({ revalidated: true, tags });
  } catch {
    return NextResponse.json(
      { error: 'Failed to revalidate' },
      { status: 500 },
    );
  }
}
