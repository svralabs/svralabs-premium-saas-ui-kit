import React from 'react';
import Card from '../components/Card';

export default {
  title: 'Components/Card',
  component: Card,
};

const Template = (args) => (
  <Card {...args}>
    <h3 className="text-lg font-medium mb-2">Card Title</h3>
    <p className="text-gray-600">This is a sample card content. You can put any content here.</p>
  </Card>
);

export const Default = Template.bind({});
