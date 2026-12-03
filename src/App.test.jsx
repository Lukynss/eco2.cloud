import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { evaluateFiveLeds } from './data/airContent';

function setupDocumentMeta() {
  let meta = document.querySelector('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'color-scheme');
    meta.setAttribute('content', 'light dark');
    document.head.appendChild(meta);
  } else {
    meta.setAttribute('content', 'light dark');
  }
  localStorage.clear();
  window.history.pushState({}, '', '/');
}

beforeEach(() => {
  setupDocumentMeta();

  window.scrollTo = vi.fn();
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(null);

  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));

  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  };

  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  window.requestAnimationFrame = (cb) => {
    cb(0);
    return 1;
  };
  window.cancelAnimationFrame = () => {};
});

describe('5-LED CO2 progression logic', () => {
  it('stays all green up to 1,000 ppm, shifts green -> orange -> red per 100 ppm, and blinks above 2,000 ppm', () => {
    expect(evaluateFiveLeds(650)).toMatchObject({
      leds: ['green', 'green', 'green', 'green', 'green'],
      blinking: false,
    });
    expect(evaluateFiveLeds(1000)).toMatchObject({
      leds: ['green', 'green', 'green', 'green', 'green'],
      blinking: false,
    });
    expect(evaluateFiveLeds(1100)).toMatchObject({
      leds: ['orange', 'green', 'green', 'green', 'green'],
      blinking: false,
    });
    expect(evaluateFiveLeds(1500)).toMatchObject({
      leds: ['orange', 'orange', 'orange', 'orange', 'orange'],
      blinking: false,
    });
    expect(evaluateFiveLeds(1600)).toMatchObject({
      leds: ['red', 'orange', 'orange', 'orange', 'orange'],
      blinking: false,
    });
    expect(evaluateFiveLeds(2000)).toMatchObject({
      leds: ['red', 'red', 'red', 'red', 'red'],
      blinking: false,
    });
    expect(evaluateFiveLeds(2100)).toMatchObject({
      leds: ['red', 'red', 'red', 'red', 'red'],
      blinking: true,
    });
  });
});

describe('ECO2 student startup multi-page & bilingual (EN + CS) SEO site', () => {
  it('renders a single main heading and accessible navigation landmarks', () => {
    render(<App />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/good air for clearer thinking/i);
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  });

  it('toggles optional underglow concept LEDs in the 3D viewer', () => {
    render(<App />);
    const underglowBtn = screen.getByRole('button', { name: /underglow leds/i });
    expect(underglowBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(underglowBtn);
    expect(underglowBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('updates CO2 reading, status, and trajectory table toggle interactively', () => {
    render(<App />);
    expect(
      screen.getByRole('status', { name: /ventilation status/i })
    ).toHaveTextContent(/good ventilation/i);

    fireEvent.click(screen.getByRole('button', { name: /closed meeting room/i }));
    expect(
      screen.getByRole('status', { name: /ventilation status/i })
    ).toHaveTextContent(/consider fresh air/i);

    const slider = screen.getByLabelText(/adjust room reading/i);
    fireEvent.change(slider, { target: { value: '2150' } });
    expect(
      screen.getByRole('status', { name: /ventilation status/i })
    ).toHaveTextContent(/needs ventilation/i);

    fireEvent.click(screen.getByRole('button', { name: /show values/i }));
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('switches journey tab to ESP32 LAN JSON sample', () => {
    render(<App />);
    const jsonTab = screen.getByRole('tab', { name: /lan json sample/i });
    fireEvent.click(jsonTab);
    expect(jsonTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/"cloud_required": false/i)).toBeInTheDocument();
  });

  it('switches peer-reviewed ventilation study exposure tabs interactively', () => {
    render(<App />);
    const elevatedTab = screen.getByRole('tab', { name: /~1,400 ppm/i });
    fireEvent.click(elevatedTab);
    expect(elevatedTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/elevated co₂ session/i)).toBeInTheDocument();
  });

  it('toggles FAQ disclosures accessibly via button aria-expanded', () => {
    render(<App />);
    const cleanQuestion = screen.getByRole('button', {
      name: /does eco₂ clean or filter the air/i,
    });
    expect(cleanQuestion).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(cleanQuestion);
    expect(cleanQuestion).toHaveAttribute('aria-expanded', 'true');
  });

  it('syncs the top hero CO2 slider with the 5-LED status and renders the 3D-printed prototype image', () => {
    render(<App />);
    const heroSlider = screen.getByLabelText(/adjust co2 level on 3d concept model/i);
    fireEvent.change(heroSlider, { target: { value: '1300' } });
    expect(
      screen.getByRole('status', { name: /ventilation status/i })
    ).toHaveTextContent(/consider fresh air/i);

    expect(
      screen.getByAltText(/3d-printed horizontal rectangular eco2 prototype facing forward/i)
    ).toBeInTheDocument();
  });

  it('navigates across SEO subpages and updates canonical URL, title, and JSON-LD', () => {
    render(<App />);

    const howLink = screen.getAllByRole('link', { name: /^how it works$/i })[0];
    fireEvent.click(howLink);

    expect(window.location.pathname).toBe('/how-it-works');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /how the 5-led sensor works/i
    );
    expect(document.title).toMatch(/5-LED CO₂ Sensor Works/i);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://eco2.cloud/how-it-works'
    );
    expect(document.getElementById('eco2-jsonld')?.textContent).toMatch(/TechArticle/);

    const ndirLink = screen.getAllByRole('link', { name: /ndir vs\. eco₂/i })[0];
    fireEvent.click(ndirLink);
    expect(window.location.pathname).toBe('/ndir-vs-eco2');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/ndir vs\. eco₂/i);
  });

  it('switches to Czech (CS) localization, updates URL to /cs, sets html[lang="cs"], hreflang, and navigates Czech subpages', () => {
    render(<App />);

    const csButtons = screen.getAllByRole('button', { name: /^cs$/i });
    fireEvent.click(csButtons[0]);

    expect(window.location.pathname).toBe('/cs');
    expect(document.documentElement.lang).toBe('cs');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /čerstvý vzduch pro jasnější hlavu/i
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://eco2.cloud/cs'
    );
    expect(document.querySelector('link[rel="alternate"][hreflang="cs"]')).toHaveAttribute(
      'href',
      'https://eco2.cloud/cs'
    );

    const howCsLink = screen.getAllByRole('link', { name: /^jak to funguje$/i })[0];
    fireEvent.click(howCsLink);

    expect(window.location.pathname).toBe('/cs/how-it-works');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /jak funguje senzor s 5 led/i
    );
  });

  it('places the dark mode toggle in the footer and updates color-scheme meta tag', () => {
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    const toggle = screen.getByRole('button', { name: /switch to dark theme/i });
    expect(footer).toContainElement(toggle);

    fireEvent.click(toggle);

    const meta = document.querySelector('meta[name="color-scheme"]');
    expect(meta).toHaveAttribute('content', 'dark');
    expect(localStorage.getItem('color-scheme')).toBe('dark');

    const revert = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(revert);
    expect(meta).toHaveAttribute('content', 'light dark');
    expect(localStorage.getItem('color-scheme')).toBeNull();
  });
});
