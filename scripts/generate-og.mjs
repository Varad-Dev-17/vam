import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';

const fontCandidates = [
  'C:\\Windows\\Fonts\\segoeuib.ttf',
  'C:\\Windows\\Fonts\\segoeui.ttf',
  'C:\\Windows\\Fonts\\arial.ttf',
];

const fontPath = fontCandidates.find((p) => fs.existsSync(p));
if (!fontPath) {
  throw new Error('No system TTF font found for Satori OG generation.');
}

const fontData = fs.readFileSync(fontPath);

const svg = await satori(
  {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        backgroundColor: '#14181F',
        color: '#F5F7FA',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        border: '1px solid #323B4A',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '-0.02em',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'center' },
                  children: [
                    'VAM',
                    {
                      type: 'span',
                      props: {
                        style: { color: '#B8FF3D' },
                        children: '.',
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: 16,
                    color: '#B8FF3D',
                    border: '1px solid #323B4A',
                    padding: '8px 16px',
                    backgroundColor: '#1B2029',
                  },
                  children: 'GLOBAL CLOUD INFRASTRUCTURE',
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: { display: 'flex', flexDirection: 'column', gap: '20px' },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: 76,
                    fontWeight: 700,
                    lineHeight: 1.02,
                    letterSpacing: '-0.03em',
                  },
                  children: 'Infrastructure beyond limits.',
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: 26,
                    color: '#B4BCC9',
                    maxWidth: '820px',
                    lineHeight: 1.4,
                  },
                  children:
                    'Deploy servers, containers, and edge workloads across 24+ cloud regions from one control plane.',
                },
              },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: '1px solid #323B4A',
              paddingTop: '24px',
              fontSize: 18,
              color: '#848E9E',
            },
            children: [
              '24+ Cloud regions · 150+ Edge locations',
              'vam.example',
            ],
          },
        },
      ],
    },
  },
  {
    width: 1200,
    height: 630,
    fonts: [
      {
        name: 'Segoe UI',
        data: fontData,
        weight: 700,
        style: 'normal',
      },
    ],
  }
);

const outDir = path.resolve('public');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'og-image.svg'), svg, 'utf8');
console.log('Generated public/og-image.svg');

