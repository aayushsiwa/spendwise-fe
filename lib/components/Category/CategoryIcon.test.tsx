import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CategoryIcon } from '@/lib/components/Category/CategoryIcon';

describe('CategoryIcon', () => {
  it('renders a known category icon', () => {
    const { container } = render(<CategoryIcon name="restaurant" />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders nothing for an unknown icon name', () => {
    const { container } = render(<CategoryIcon name="does_not_exist" />);

    expect(container).toBeEmptyDOMElement();
  });
});
