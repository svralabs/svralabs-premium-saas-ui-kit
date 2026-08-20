import React from 'react';
import Input from '../components/Input';

export default {
  title: 'Components/Input',
  component: Input,
  argTypes: {
    type: {
      control: {
        type: 'select',
        options: ['text', 'password', 'email', 'number'],
      },
    },
    error: {
      control: 'boolean',
    },
  },
};

const Template = (args) => <Input {...args} />;

export const Default = Template.bind({});
Default.args = {
  placeholder: 'Enter text...',
};

export const Password = Template.bind({});
Password.args = {
  type: 'password',
  placeholder: 'Enter password...',
};

export const Error = Template.bind({});
Error.args = {
  error: true,
  placeholder: 'Error state...',
};
