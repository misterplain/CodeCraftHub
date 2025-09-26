/**
 * utils/responseHandler.js
 * Small helper for consistent JSON responses.
 */

const sendResponse = (res, status, message, data = null) => {
  res.status(status).json({
    success: status >= 200 && status < 300,
    message,
    data,
  });
};

module.exports = sendResponse;