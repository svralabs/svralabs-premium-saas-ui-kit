import { rest } from 'msw';

const mockData = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ],
  products: [
    { id: 1, name: 'Premium Plan', price: 29.99, description: 'All features included' },
    { id: 2, name: 'Basic Plan', price: 9.99, description: 'Essential features only' },
  ],
};

export const handlers = [
  rest.get('https://api.svralabs.com/users', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(mockData.users)
    );
  }),

  rest.get('https://api.svralabs.com/products', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(mockData.products)
    );
  }),

  rest.post('https://api.svralabs.com/users', (req, res, ctx) => {
    const newUser = req.body;
    mockData.users.push(newUser);
    return res(
      ctx.status(201),
      ctx.json(newUser)
    );
  }),

  rest.put('https://api.svralabs.com/users/:id', (req, res, ctx) => {
    const { id } = req.params;
    const updatedUser = req.body;
    const index = mockData.users.findIndex(user => user.id === parseInt(id));
    if (index !== -1) {
      mockData.users[index] = updatedUser;
      return res(
        ctx.status(200),
        ctx.json(updatedUser)
      );
    }
    return res(
      ctx.status(404),
      ctx.json({ message: 'User not found' })
    );
  }),

  rest.delete('https://api.svralabs.com/users/:id', (req, res, ctx) => {
    const { id } = req.params;
    const index = mockData.users.findIndex(user => user.id === parseInt(id));
    if (index !== -1) {
      mockData.users.splice(index, 1);
      return res(
        ctx.status(200),
        ctx.json({ message: 'User deleted' })
      );
    }
    return res(
      ctx.status(404),
      ctx.json({ message: 'User not found' })
    );
  }),
];
