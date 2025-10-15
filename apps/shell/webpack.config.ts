import { withModuleFederation } from '@nx/module-federation/angular';
import config from './module-federation.config';

export default async (webpackConfig) => {
  const mfConfigFunction = await withModuleFederation(config, { dts: false });

  // Call the function with the webpack config object
  const baseConfig = mfConfigFunction(webpackConfig);

  return {
    ...baseConfig,
    devServer: {
      ...(baseConfig.devServer || {}),
      historyApiFallback: true,
    },
  };
};