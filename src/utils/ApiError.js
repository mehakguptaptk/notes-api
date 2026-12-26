// child class "ApiError" inherited from parent inbuilt class "Error"
// inside that constructor is called
class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

export { ApiError };