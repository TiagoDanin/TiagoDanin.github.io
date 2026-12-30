import type { Meta, StoryObj } from '@storybook/nextjs';

import { StoreLinks } from './StoreLinks';

/** The store buttons on `/app/[appId]`. `<html data-store="apple">` puts the App Store first. */
const meta = {
  title: 'UI/StoreLinks',
  component: StoreLinks,
  parameters: { layout: 'centered' },
  args: {
    playUrl: 'https://play.google.com/store/apps/details?id=com.tiagodanin.scoreboard',
    appStoreUrl: 'https://apps.apple.com/app/id6852862637',
    playLabel: 'Download on Google Play',
    appStoreLabel: 'Download on the App Store',
    accentColor: '#0462D3',
  },
} satisfies Meta<typeof StoreLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BothStores: Story = {};

/** An Android-only app keeps its one button highlighted on every device. */
export const GooglePlayOnly: Story = { args: { appStoreUrl: undefined } };
