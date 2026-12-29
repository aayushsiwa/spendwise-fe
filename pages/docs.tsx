import type { GetStaticProps } from 'next';

import Docs from '@/lib/containers/Docs/Docs';

const DocsPage = () => {
  return <Docs />;
};

export const getStaticProps: GetStaticProps = async () => ({
  props: {
    docsView: true,
  },
});

export default DocsPage;
