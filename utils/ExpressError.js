class ExpressError extends Error {
    constructor(statusCode, message){
        this.super();
        this.statusCode = statusCode;
        this.message = message;
    }
}

module.exports = ExpressError;