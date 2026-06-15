export async function connect(config, logger) {
  logger.info({ config }, 'connecting to database');
  return createConnection(config);
}
