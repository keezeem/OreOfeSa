
import PusherServer from 'pusher';
import PusherClient from 'pusher-js';

declare global {
    // eslint-disable-next-line no-var
    var pusherServerInstance: PusherServer | undefined;

    // eslint-disable-next-line no-var
    var pusherClientInstance: PusherClient | undefined;
}

const appKey = process.env.NEXT_PUBLIC_PUSHER_APP_KEY;

if (!appKey) {
    throw new Error('Missing NEXT_PUBLIC_PUSHER_APP_KEY');
}

if (!global.pusherServerInstance) {
    global.pusherServerInstance = new PusherServer({
        appId: process.env.PUSHER_APP_ID!,
        key: appKey,
        secret: process.env.PUSHER_SECRET!,
        cluster: 'mt1',
        useTLS: true
    });
}

if (!global.pusherClientInstance) {
    global.pusherClientInstance = new PusherClient(appKey, {
        cluster: 'mt1',
        channelAuthorization: {
            endpoint: '/api/pusher-auth',
            transport: 'ajax'
        }
    });
}

export const pusherServer = global.pusherServerInstance;
export const pusherClient = global.pusherClientInstance;
