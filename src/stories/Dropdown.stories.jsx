import React, { useState } from 'react';
import Dropdown from '../components/Dropdown';

export default {
  title: 'Components/Dropdown',
  component: Dropdown,
};

const items = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

export const Default = () => {
  const [selected, setSelected] = useState(items[0]);

  return (
    <Dropdown
      items={items}
      selected={selected}
      onSelect={setSelected}
    />
  );
};
