import type { LoaderFunctionArgs } from '@modern-js/runtime/router';

export interface ConsumerData {
    message: string;
    timestamp: string;
    source: string;
    remoteStatus: string;
}

export const loader = async (_args: LoaderFunctionArgs): Promise<ConsumerData> => {
    // Simulate data fetching for the consumer app
    const data: ConsumerData = {
        message: 'Welcome to the Consumer Application!',
        timestamp: new Date().toISOString(),
        source: 'Consumer Data Loader (SSR)',
        remoteStatus: 'Connected to Remote Module',
    };

    // Simulate a small delay to show data loading
    await new Promise(resolve => setTimeout(resolve, 100));

    return data;
};
