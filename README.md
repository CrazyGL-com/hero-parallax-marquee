<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-parallax-marquee/banner-full.png" alt="Parallax Marquee" width="640">
</p>

# @crazygl/hero-parallax-marquee

A horizontally-scrolling strip of image cards at different depths. Each card has its own depth, vertical offset, and speed multiplier — closer cards scroll faster, distant ones drift past slowly, creating a layered 3D parallax read.

## Demo
[Parallax Marquee](https://crazygl.com/hero/parallax-marquee)

## Install

```bash
npm install @crazygl/hero-parallax-marquee
```

## Usage

```tsx
import ParallaxMarquee from '@crazygl/hero-parallax-marquee';

export default function Hero() {
  return (
    <ParallaxMarquee
      heading="PARALLAX"
      card1Image="/work/cover-1.jpg"
      card2Image="/work/cover-2.jpg"
      baseSpeed={60}
    />
  );
}
```

## Customise

- **Content** — `heading`, `subheading`, and five card slots `cardNImage` with per-card `cardNDepth`, `cardNY`, `cardNSpeed`.
- **Marquee** — `baseSpeed`, `cardWidth`, `cardHeight`, `gap`, `perspective`, `maxRotation`.
- **Style** — `borderRadius`, `bgColor`, `transparentBackground`.
- **Typography** — `textColor`, `fontSize`, `letterSpacing`, `headingFontFamily`, `headingFontWeight`.

## Best for

- Gallery-style portfolio reels and agency homepage banners.
- Travel landing pages and e-commerce category strips.
- Festival lineups, sports / streetwear drops.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
