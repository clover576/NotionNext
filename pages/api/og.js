import { ImageResponse } from 'next/og'

export const config = {
  runtime: 'edge'
}

/**
 * Site-owned OG image (1200x630), generated at the edge so no binary
 * asset needs to live in the repo. Replaces Notion's stock page cover.
 */
export default function handler() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'linear-gradient(135deg, #06231a 0%, #0a3d2c 55%, #0e5c40 100%)',
          color: '#eafff3',
          fontFamily: 'sans-serif'
        }}>
        <div style={{ display: 'flex', position: 'relative', width: 180, height: 180 }}>
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: 18,
              width: 84,
              height: 84,
              borderRadius: '50%',
              background: '#2ee59d'
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: 18,
              width: 84,
              height: 84,
              borderRadius: '50%',
              background: '#25c985'
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 18,
              bottom: 18,
              width: 84,
              height: 84,
              borderRadius: '50%',
              background: '#25c985'
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 18,
              bottom: 18,
              width: 84,
              height: 84,
              borderRadius: '50%',
              background: '#2ee59d'
            }}
          />
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, marginTop: 36, letterSpacing: 1 }}>
          X与谷歌新闻技术资讯中文精选
        </div>
        <div style={{ fontSize: 34, marginTop: 18, color: '#b9f4d8' }}>
          Tech news from X &amp; Google News, curated in Chinese
        </div>
        <div style={{ fontSize: 28, marginTop: 28, color: '#7fdcae' }}>
          cloverhub.ivy1314.top
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
