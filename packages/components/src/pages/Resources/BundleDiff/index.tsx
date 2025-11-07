import React, { useEffect } from 'react';
import { DiffContainer } from './DiffContainer';
import { useUrlQuery } from 'src/utils';
import { Client } from '@rsdoctor/types';
import { RsdoctorManifest } from '@rsdoctor/types/src/manifest';

export * from './constants';
export * from './DiffContainer';

export const Page: React.FC = () => {
  const query = useUrlQuery();
  const [dataJson, setDataJson] = React.useState<RsdoctorManifest[]>([]);

  useEffect(() => {
    (async () => {
      if (!query) return;
      const [baselien, current] =
        query[Client.RsdoctorClientUrlQuery.DataJson]?.split(',') || [];
      if (baselien && current) {
        try {
          const manifests = await Promise.all([
            fetch(baselien).then((res) => res.json()),
            fetch(current).then((res) => res.json()),
          ]);

          console.log('Fetched manifests from URL query:', manifests);

          setDataJson(manifests);
        } catch (err) {
          console.error('Failed to parse manifests from URL query:', err);
        }
      }
    })();
  }, [query]);

  return <DiffContainer manifests={dataJson} />;
};
