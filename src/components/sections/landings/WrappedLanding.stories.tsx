import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, userEvent, within } from 'storybook/test';

import copy from '../../../../contents/landingpage/wrapped-love-stories.json';
import { WrappedLanding } from './WrappedLanding';

/** `/app/wrapped-love-stories`: the hero is a story that plays and colours the section. */
const meta = {
  title: 'Sections/Landings/WrappedLanding',
  component: WrappedLanding,
  parameters: { layout: 'fullscreen' },
  args: {
    copy,
    locale: 'en',
    icon: '/images/apps/wrapped-love-stories/icon.webp',
    playUrl: 'https://play.google.com/store/apps/details?id=com.tiagodanin.wrapped_love',
    appStoreUrl: 'https://apps.apple.com/app/id6852862950',
  },
} satisfies Meta<typeof WrappedLanding>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The next button moves the story to the second scene. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: copy.player.next }));
    await expect(canvas.getByText(copy.scenes.messages.number)).toBeInTheDocument();
  },
};
