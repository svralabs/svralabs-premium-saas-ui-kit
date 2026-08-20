import React, { useState } from 'react';
import Dropdown from '../components/Dropdown';

export default {
  title: 'Components/Dropdown',
  component: Dropdown,
};

const Template = (args) => {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <Dropdown
      {...args}
      selectedOption={selectedOption}
      onSelect={(option) => setSelectedOption(option)}
    />
  );
};

export const Default = Template.bind({});
Default.args = {
  options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
  placeholder: 'Select an option',
};
