import type { RandomSource } from 'vitest'
import { expect, test } from 'vitest'
import { Chat } from './chat.js'

function createUser(random: RandomSource) {
  return random.span('user', () => ({
    name: random.pick(['Alice', 'Bob', 'Carol']),
    online: random.bool(),
  }))
}

test('a message reaches an offline user', {
  repeats: 99,
  examples: [
    {
      $user: [
        { name: 'Alice', online: true },
        { name: 'Bob', online: false },
      ],
      network: { delay: 51 },
    },
  ],
}, async ({ random }) => {
  const sender = createUser(random)
  const receiver = createUser(random)
  const network = random.fork('network')
  const chat = new Chat({ delay: network.span('delay', () => network.int(0, 100)) })
  await chat.send(sender, receiver, 'hello')
  expect(await chat.inbox(receiver)).toEqual(['hello'])
})
