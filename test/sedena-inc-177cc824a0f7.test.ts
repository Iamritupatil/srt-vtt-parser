import { parse } from '../src/index.ts';
import { describe, it, expect } from 'vitest';

describe('srt-vtt-parser', () => {
  it('should parse srt file cut off after an id', () => {
    const raw = `1
00:01:42,821 --> 00:01:44,289
(SIREN WAILING IN DISTANCE)

2`;

    const parsedResult = parse(raw);
    expect(parsedResult).toEqual({
      entries: [
        {
          from: 102821,
          id: '1',
          text: '(SIREN WAILING IN DISTANCE)',
          to: 104289
        }
      ]
    });
  });
});
