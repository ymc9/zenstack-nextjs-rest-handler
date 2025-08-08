import { db } from '@/lib/db';
import { enhance } from '@zenstackhq/runtime';
import { RestApiHandler } from '@zenstackhq/server/api';
import { NextRequestHandler } from '@zenstackhq/server/next';

export const dynamic = 'force-dynamic';

const handler = NextRequestHandler({
    getPrisma: () => enhance(db),
    handler: RestApiHandler({
        endpoint: 'http://localhost:3000/api',
    }),
    useAppDir: true,
});

export {
    handler as DELETE,
    handler as GET,
    handler as PATCH,
    handler as POST,
    handler as PUT,
};
