const errorMiddleware = (err, req, res, next) => {
    console.error("Error in middle ware ", err);
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal server Error ";
    return res.statusCode(statusCode).json({
        success: false,
        message: message });
}
export default errorMiddleware;