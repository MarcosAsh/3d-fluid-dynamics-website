import { NextResponse } from 'next/server';

const RATE_LIMIT = new Map<string, number>();

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  const lastRequest = RATE_LIMIT.get(ip) || 0;
  
  if (now - lastRequest < 60000) {  // 1 minute cooldown
    return NextResponse.json({ error: 'Rate limited' }, { status: 429 });
  }
  RATE_LIMIT.set(ip, now);

  const params = await request.json();
  console.log('Render requested:', params);

  const modalEndpoint = process.env.MODAL_RENDER_ENDPOINT;

  if (!modalEndpoint) {
    return NextResponse.json({ error: 'MODAL_RENDER_ENDPOINT not set' }, { status: 500 });
  }

  try {
    const response = await fetch(modalEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        job_id: `job_${Date.now()}`,
        wind_speed: params.windSpeed ?? 1.0,
        viz_mode: params.vizMode ?? 1,
        collision_mode: params.collisionMode ?? 1,
        duration: params.duration ?? 10,
        model: params.model ?? 'car',
      }),
    });

    const result = await response.json();
    
    // Modal returns {status, video_url, cd_value} directly
    return NextResponse.json(result);
  } catch (error) {
    console.error('Modal call failed:', error);
    return NextResponse.json({ status: 'error', error: 'Render failed' }, { status: 500 });
  }
}