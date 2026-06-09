import { NextResponse, type NextRequest } from 'next/server'
import { listWpPosts } from '@/lib/api/wordpress'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl

  const pageRaw = Number(searchParams.get('page') ?? 1)
  const perPageRaw = Number(searchParams.get('per_page') ?? 6)
  const page =
    Number.isFinite(pageRaw) && pageRaw > 0 ? Math.floor(pageRaw) : 1
  const perPage = Number.isFinite(perPageRaw)
    ? Math.max(1, Math.min(100, Math.floor(perPageRaw)))
    : 6
  const search = searchParams.get('search') ?? undefined

  try {
    const data = await listWpPosts({ page, perPage, search })
    return NextResponse.json(
      {
        success: true,
        data,
      },
      {
        headers: {
          'cache-control':
            'public, s-maxage=600, stale-while-revalidate=86400',
        },
      },
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch posts'
    return NextResponse.json(
      { success: false, error: message },
      { status: 502 },
    )
  }
}
