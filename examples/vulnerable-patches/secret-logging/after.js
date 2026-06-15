export async function connect(config, logger, requestId) {
  logger.info({ requestId, host: config.host }, 'connecting to database');
  return createConnection(config);
}
