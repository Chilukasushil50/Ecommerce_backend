function successResponse(data, message = "Success") {
  return {
    status: 200,
    success: true,
    message,
    data,
  };
}

function serverError(message = "Something went wrong", data = null, error = null) {
  return {
    status: 500,
    success: false,
    message,
    data,
    err: error,
  };
}

function notfoundResponse(message = "Not found", data = null) {
  return {
    status: 403,
    success: false,
    message,
    data,
  };
}

function notMatchResponse(message = "Not Match", data = null) {
  return {
    status: 401,
    success: false,
    message,
    data,
  };
}

function foundResponse(message = "Already exists", data = null) {
  return {
    status: 200,
    success: false,
    message,
    data,
  };
}

function badRequestResponse(message = "Bad Request", data = null) {
  return {
    status: 400,
    success: false,
    message,
    data,
  };
}

module.exports = {
  successResponse,
  serverError,
  notfoundResponse,
  notMatchResponse,
  foundResponse,
  badRequestResponse,
};
