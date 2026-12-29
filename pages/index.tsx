import type { GetServerSideProps } from 'next';

import BaseLayout from '@/lib/Layout/BaseLayout/BaseLayout';
import Home from '@/lib/containers/Home/Home';
import Landing from '@/lib/containers/Landing/Landing';

type HomePageProps = {
  landingView: boolean;
};

const HomePage = ({ landingView }: HomePageProps) => {
  if (landingView) {
    return <Landing />;
  }

  return (
    <BaseLayout showPeriodSelector>
      <Home />
    </BaseLayout>
  );
};

export const getServerSideProps: GetServerSideProps<
  HomePageProps
> = async () => ({
  props: {
    landingView: process.env.LANDING_VIEW === 'true',
  },
});

export default HomePage;
