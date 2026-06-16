/********************************************************************
 *  Copyright 2025 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this 
 * file in accordance with the terms of the Adobe license agreement 
 * accompanying it. 
 *******************************************************************/
  
// https://storybook.js.org/docs/7.0/preact/writing-stories/introduction
import type { Meta, StoryObj } from '@storybook/preact';
import { Greeting as component, GreetingProps } from '@/greeting/containers/Greeting';

const meta: Meta<GreetingProps> = {
  title: 'Containers/Greeting',
  component,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered', // centered | fullscreen
  },
};

export default meta;

type Story = StoryObj<GreetingProps>;

/**
 * ```ts
 * import { Greeting } from '@/greeting/containers/Greeting';
 * ```
 */

export const Greeting: Story = {
  args: {
    children: "👋 Howdy, I'm Howdy!",
  },
};
