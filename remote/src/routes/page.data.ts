import type { LoaderFunctionArgs } from '@modern-js/runtime/router';

export interface WelcomeData {
    message: string;
    timestamp: string;
    source: string;
}

export const loader = async (_args: LoaderFunctionArgs): Promise<WelcomeData> => {
    // Simulate data fetching - in a real app, this could be an API call
    const data: WelcomeData = {
        message: 'Welcome to the Remote Module!',
        timestamp: new Date().toISOString(),
        source: 'Remote Data Loader (SSR)',
    };

    // Simulate a small delay to show data loading
    await new Promise(resolve => setTimeout(resolve, 100));

    return data;
};
