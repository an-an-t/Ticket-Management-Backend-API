export const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        // Only show detailed stack traces in development mode for security
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
};