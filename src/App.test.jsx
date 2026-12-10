import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { COPY, classifyCo2, computeBuildingMetrics } from './data/schoolContent';
import { ROUTES_META_BY_LANG } from './seo/routesMeta';

function setupDocumentMeta() {
  let meta = document.querySelector('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'color-scheme');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', 'light dark');
  localStorage.clear();
  window.history.pushState({}, '', '/');
}

beforeEach(() => {
  setupDocumentMeta();

  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  // jsdom has no WebGL, so the twin renders its 2D plan fallback.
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

function getTwin() {
  return screen.getByRole('region', { name: /interactive 3d model of a sample school/i });
}

describe('CO2 classification and building metrics', () => {
  it('classifies CO2 around the 1,000 ppm comfort line and the 1,500 ppm legal limit', () => {
    expect(classifyCo2(650).id).toBe('good');
    expect(classifyCo2(1000).id).toBe('good');
    expect(classifyCo2(1250).id).toBe('warn');
    expect(classifyCo2(1500).id).toBe('warn');
    expect(classifyCo2(1501).id).toBe('crit');
  });

  it('computes building averages and rooms over the limit for each scenario', () => {
    const lesson = computeBuildingMetrics('lesson3');
    const recess = computeBuildingMetrics('recess');
    expect(lesson.criticalCount).toBeGreaterThan(0);
    expect(recess.criticalCount).toBe(0);
    expect(recess.avgCo2).toBeLessThan(lesson.avgCo2);
  });
});

// En dash (U+2013) and em dash (U+2014), written as escapes so the source stays clean.
const DASHES = /[\u2013\u2014]/;

describe('Copy hygiene', () => {
  it('contains no em dashes or en dashes in any visible copy or SEO metadata', () => {
    const serialize = (value) =>
      JSON.stringify(value, (_key, v) => (typeof v === 'function' ? v(2, 9) : v));
    expect(serialize(COPY)).not.toMatch(DASHES);
    expect(serialize(ROUTES_META_BY_LANG)).not.toMatch(DASHES);

    render(<App />);
    expect(document.body.textContent).not.toMatch(DASHES);
    expect(document.title).not.toMatch(DASHES);
  });

  it('uses one primary CTA label for the demo intent everywhere on the page', () => {
    render(<App />);
    const ctas = screen.getAllByRole('link', { name: /^book a 3d demo$/i });
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    ctas.forEach((link) => expect(link).toHaveAttribute('href', '/#demo'));
    expect(screen.getByRole('button', { name: /^book a 3d demo$/i })).toHaveAttribute(
      'type',
      'submit'
    );
  });
});

describe('ECO2 landing page (EN + CS)', () => {
  it('renders one left-aligned hero heading, primary navigation and both editorial photographs', () => {
    render(<App />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Classroom air. Live in 3D.');
    expect(screen.getByRole('navigation', { name: /^primary$/i })).toBeInTheDocument();

    expect(screen.getByRole('img', { name: /classroom with a small white air sensor/i })).toHaveAttribute(
      'src',
      '/images/classroom-sensor.jpg'
    );
    expect(screen.getByRole('img', { name: /school building with a glazed corridor/i })).toHaveAttribute(
      'src',
      '/images/school-architecture.jpg'
    );
  });

  it('keeps both side panels hidden by default, expands the room list, opens and closes a classroom inspector, and scrubs the timeline', () => {
    render(<App />);
    const twin = getTwin();

    // Both left drawer and right inspector start closed so the 3D stage breathes.
    const roomsToggle = within(twin).getByRole('button', { name: /rooms/i });
    expect(roomsToggle).toHaveAttribute('aria-expanded', 'false');
    expect(within(twin).queryByRole('status', { name: /room status/i })).toBeNull();
    expect(within(twin).getByText(/2 of 9 above 1,500 ppm/i)).toBeInTheDocument();

    // Expand left room drawer and pick Computer Lab to open the closable right inspector.
    fireEvent.click(roomsToggle);
    expect(roomsToggle).toHaveAttribute('aria-expanded', 'true');
    const pcButtons = within(twin).getAllByRole('button', { name: /computer lab/i });
    fireEvent.click(pcButtons[pcButtons.length - 1]);

    expect(within(twin).getByRole('status', { name: /room status/i })).toHaveTextContent(
      /ventilate now/i
    );

    // Scrub timeline to 10:50 long break (650 min) and verify live readings drop to fresh air.
    const timeline = within(twin).getByLabelText(/time of day/i);
    fireEvent.change(timeline, { target: { value: '650' } });
    expect(within(twin).getByRole('status', { name: /room status/i })).toHaveTextContent(
      /fresh air/i
    );
    expect(within(twin).getByText(/0 of 9 above 1,500 ppm/i)).toBeInTheDocument();

    // Close the right inspector via its X button.
    fireEvent.click(within(twin).getByRole('button', { name: /close classroom inspector/i }));
    expect(within(twin).queryByRole('status', { name: /room status/i })).toBeNull();
  });

  it('isolates a floor and selects a room from the expandable drawer', () => {
    render(<App />);
    const twin = getTwin();
    const floor2 = within(twin).getByRole('button', { name: /^floor 2$/i });
    fireEvent.click(floor2);
    expect(floor2).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(within(twin).getByRole('button', { name: /rooms/i }));
    expect(within(twin).queryByRole('button', { name: /computer lab/i })).toBeNull();

    const labButtons = within(twin).getAllByRole('button', { name: /science lab/i });
    fireEvent.click(labButtons[labButtons.length - 1]);
    expect(within(twin).getByText('sensor.school_lab_co2')).toBeInTheDocument();
  });

  it('switches study conditions in the science tabs', () => {
    render(<App />);
    const tablist = screen.getByRole('tablist', { name: /co₂ level in the study/i });
    const elevated = within(tablist).getByRole('tab', { name: /1,400 ppm/i });
    expect(elevated).toHaveAttribute('aria-selected', 'true');

    const baseline = within(tablist).getByRole('tab', { name: /550 ppm/i });
    fireEvent.click(baseline);
    expect(baseline).toHaveAttribute('aria-selected', 'true');
    expect(elevated).toHaveAttribute('aria-selected', 'false');

    fireEvent.keyDown(baseline, { key: 'ArrowDown' });
    expect(within(tablist).getByRole('tab', { name: /945 ppm/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  it('opens and closes FAQ answers', () => {
    render(<App />);
    const question = screen.getByRole('button', {
      name: /does any school data go to an outside cloud/i,
    });
    expect(question).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: /does any school data go/i })).not.toHaveAttribute(
      'inert'
    );
    fireEvent.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'false');
  });

  it('validates the demo form with visible labels and shows the ready state', () => {
    render(<App />);
    const email = screen.getByLabelText(/^school email$/i);
    expect(email).not.toHaveAttribute('placeholder');
    expect(screen.getByLabelText(/number of classrooms/i)).toBeInTheDocument();

    const submit = screen.getByRole('button', { name: /^book a 3d demo$/i });
    fireEvent.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(/enter an email address/i);
    expect(email).toHaveAttribute('aria-invalid', 'true');

    fireEvent.change(email, { target: { value: 'reditel@zs-demo.cz' } });
    fireEvent.change(screen.getByLabelText(/number of classrooms/i), { target: { value: '24' } });
    fireEvent.click(submit);

    expect(screen.getByText(/your request is ready to send/i)).toBeInTheDocument();
    const draft = screen.getByRole('link', { name: /open email draft/i });
    expect(draft.getAttribute('href')).toMatch(/^mailto:info@eco2\.cloud\?subject=/);
    expect(decodeURIComponent(draft.getAttribute('href'))).toMatch(/reditel@zs-demo\.cz/);
  });

  it('navigates to SEO subpages and updates canonical URL, title and JSON-LD', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /^primary$/i });
    fireEvent.click(within(nav).getByRole('link', { name: /^hardware$/i }));

    expect(window.location.pathname).toBe('/hardware');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /proven ikea sensors, installed for you/i
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://eco2.cloud/hardware'
    );
    expect(document.title).toMatch(/IKEA ALPSTUGA and VINDSTYRKA/);
    expect(document.getElementById('eco2-jsonld')?.textContent).toMatch(/TechArticle/);
    expect(screen.getByRole('navigation', { name: /more about eco₂/i })).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole('link', { name: /^platform$/i }));
    expect(window.location.pathname).toBe('/platform');
    expect(getTwin()).toBeInTheDocument();
  });

  it('switches to Czech, updates the URL to /cs and navigates Czech subpages', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /^cs$/i })[0]);

    expect(window.location.pathname).toBe('/cs');
    expect(document.documentElement.lang).toBe('cs');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Vzduch ve třídách. Živě ve 3D.'
    );
    expect(screen.getAllByRole('link', { name: /^objednat 3d ukázku$/i }).length).toBeGreaterThan(0);

    const nav = screen.getByRole('navigation', { name: /hlavní navigace/i });
    fireEvent.click(within(nav).getByRole('link', { name: /^platforma$/i }));
    expect(window.location.pathname).toBe('/cs/platform');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /3d digitální dvojče na home assistantu/i
    );
  });

  it('toggles the theme, syncing every toggle and the color-scheme meta tag', () => {
    render(<App />);
    const toggles = screen.getAllByRole('button', { name: /switch to dark theme/i });
    expect(toggles).toHaveLength(2);
    fireEvent.click(toggles[0]);

    const meta = document.querySelector('meta[name="color-scheme"]');
    expect(meta).toHaveAttribute('content', 'dark');
    expect(localStorage.getItem('color-scheme')).toBe('dark');
    // The footer toggle follows the header toggle.
    expect(screen.getAllByRole('button', { name: /switch to light theme/i })).toHaveLength(2);

    fireEvent.click(screen.getAllByRole('button', { name: /switch to light theme/i })[1]);
    expect(meta).toHaveAttribute('content', 'light dark');
    expect(localStorage.getItem('color-scheme')).toBeNull();
  });

  it('switches IKEA hardware models, notification channels, Home Assistant YAML view, and pricing estimator', () => {
    render(<App />);
    const vindstyrkaTab = screen.getByRole('tab', { name: /vindstyrka/i });
    fireEvent.click(vindstyrkaTab);
    expect(vindstyrkaTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/IKEA VINDSTYRKA/i)).toBeInTheDocument();

    const yamlTab = screen.getByRole('tab', { name: /yaml/i });
    fireEvent.click(yamlTab);
    expect(screen.getByText(/automations\.yaml/i)).toBeInTheDocument();

    const slider = screen.getByLabelText(/estimate for your school/i);
    fireEvent.change(slider, { target: { value: '6' } });
    expect(screen.getByText(/6 rooms/i)).toBeInTheDocument();
  });
});
