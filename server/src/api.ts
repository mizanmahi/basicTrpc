import express from 'express';
import { publicProcedure, router } from './trpc';
import * as trpcExpress from '@trpc/server/adapters/express';
import z from 'zod';
import cors from 'cors';

// create a simple express server

const app = express();
const port = 3000;

// add cors
app.use(
   cors({
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST'],
      allowedHeaders: ['Content-Type'],
   })
);

const appRouter = router({
   hello: publicProcedure.query(() => {
      return 'Hello, world!';
   }),
   add: publicProcedure
      .input(z.object({ a: z.number(), b: z.number() }))
      .mutation((opts) => {
         const { a, b } = opts.input;
         return a + b;
      }),
});

app.use('/trpc', trpcExpress.createExpressMiddleware({ router: appRouter }));

app.listen(port, () => {
   console.log(`Server is running at http://localhost:${port}`);
});

// Export type router type signature,
export type AppRouter = typeof appRouter;
