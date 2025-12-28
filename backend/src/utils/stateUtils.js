function validateState(stateData) {
  const parsedStateData = JSON.parse(stateData)
  const { random, action, timestamp } = parsedStateData

  if (!random || !action || !timestamp) {
    throw new Error('Invalid state')
  }
  const fiveMinutesAgo = Date.now() - 5 * 60 * 1000
  if (timestamp < fiveMinutesAgo) {
    throw new Error('State expired')
  }
  return action
}

module.exports = { validateState }
