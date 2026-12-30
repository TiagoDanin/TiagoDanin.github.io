import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, userEvent, within } from 'storybook/test';

import copy from '../../../../contents/landingpage/skinda.json';
import { SkindaLanding } from './SkindaLanding';

/** `/app/skinda`: a shelf of bottles and the check of which ones clash. */
const meta = {
  title: 'Sections/Landings/SkindaLanding',
  component: SkindaLanding,
  parameters: { layout: 'fullscreen' },
  args: {
    copy,
    locale: 'en',
    icon: '/images/apps/skinda/icon.webp',
    playUrl: 'https://play.google.com/store/apps/details?id=com.tiagodanin.skinda',
  },
} satisfies Meta<typeof SkindaLanding>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Retinol and acid get the warning. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [retinol, acid] = copy.clash.products;
    await userEvent.click(canvas.getByRole('button', { name: retinol.name }));
    await userEvent.click(canvas.getByRole('button', { name: acid.name }));
    await expect(canvas.getByText(copy.clash.pairs[0].title)).toBeInTheDocument();
  },
};
