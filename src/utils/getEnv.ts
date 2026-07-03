const getEnv = (envName: string, instead: string | number | boolean) => {
  /**
   * @returns (instead) if the env variable does not exist
   */
  return process.env[envName] || instead;
};

export default getEnv;
