import React from 'react';
import Card from '../components/Card';

export default {
  title: 'Components/Card',
  component: Card,
};

const Template = (args) => (
  <Card {...args}>
    <div className="p-6">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white">Card Title</h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        This is a sample card content. You can put any content here.
      </p>
    </div>
  </Card>
);

export const Default = Template.bind({});
Default.args = {};
