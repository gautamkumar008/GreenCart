const successResponse = (res, message, data = null, statusCode = 200) => {
    return res.status(statusCode).json({
        status: true,
        message: message,
        data: data
    });
};

const errorResponse = (res, message, statusCode = 500) => {
    return res.status(statusCode).json({
        status: false,
        message: message
    });
};

module.exports = {
    successResponse,
    errorResponse
};