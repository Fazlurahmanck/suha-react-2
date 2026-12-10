import { render, screen } from '@testing-library/react';
import App from './App';

test('links to all four course detail pages from the featured course cards', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /IT & Digital Skills Training in Nilambur and Kochi/i })).toBeInTheDocument();

  const courses = [
    ['Artificial Intelligence (AI)', '/artificial-intelligence-course'],
    ['Python Full Stack Development with React', '/python-full-stack-with-react'],
    ['Data Science with Analytics', '/data-science-with-analytics'],
    ['Digital Marketing with Graphic Design', '/digital-marketing-with-graphic-design'],
  ];

  for (const [name, path] of courses) {
    expect(screen.getByRole('link', { name: `More details about ${name}` })).toHaveAttribute('href', path);
  }
});
