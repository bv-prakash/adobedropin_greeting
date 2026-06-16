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
import { GreetingInput as component, GreetingInputProps } from '@/greeting/components/GreetingInput';

/**
 * Use GreetingInputs to [replace this text with components purpose].
 */
const meta: Meta<GreetingInputProps> = {
  title: 'Components/GreetingInput',
  component,
  argTypes: {
    children: {
      description: 'Add text to the GreetingInput.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'GreetingInput defaultValue for children.' },
      },
    },
    onClick: {
      description: 'Add a click handler.',
      table: {
        type: { summary: 'function' },
      },
      action: 'onClick',
    },
  },
};

export default meta;

type Story = StoryObj<GreetingInputProps>;

/**
 * <GreetingInput>👋 Hello from your new GreetingInput story!</GreetingInput>
 */
export const GreetingInput: Story = {
  args: {
    children: "👋 Hello from your new GreetingInput story!",
  },
};
