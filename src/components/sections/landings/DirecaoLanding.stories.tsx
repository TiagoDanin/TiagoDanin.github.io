import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, userEvent, within } from 'storybook/test';

import copy from '../../../../contents/landingpage/direcao-facil.json';
import { DirecaoLanding } from './DirecaoLanding';

/** `/app/direcao-facil`: a quiz in the hero and a road with the features. */
const meta = {
  title: 'Sections/Landings/DirecaoLanding',
  component: DirecaoLanding,
  parameters: { layout: 'fullscreen' },
  args: {
    copy,
    locale: 'en',
    icon: '/images/apps/direcao-facil/icon.webp',
    playUrl: 'https://play.google.com/store/apps/details?id=com.direcaofacil',
  },
} satisfies Meta<typeof DirecaoLanding>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The right option of the first question gets the app's green reply. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [question] = copy.quiz.questions;
    await userEvent.click(canvas.getByText(question.options[question.answer]));
    await expect(canvas.getByText(copy.quiz.right)).toBeInTheDocument();
  },
};
