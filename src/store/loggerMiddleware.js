const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Action dispatched:", action.type);
  console.log("Payload:", action.payload);

  return next(action);
};

export default loggerMiddleware;