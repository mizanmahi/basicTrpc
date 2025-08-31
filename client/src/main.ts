import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../../server/src/api';

const trpc = createTRPCClient<AppRouter>({
   links: [
      httpBatchLink({
         url: 'http://localhost:3000/trpc',
      }),
   ],
});

const main = async () => {
   const hello = await trpc.hello.query();
   console.log('Hello:', hello);

   const sum = await trpc.add.mutate({ a: 1, b: 2 });
   console.log('Sum:', sum);
};

main();
