

export class ActionAuthError extends Error {
    constructor(message?: string) {
        super(message ?? "error")
    }
}

export class ActionFormDataError extends Error {
    constructor(message?: string) {
        super(message ?? "error")
    }
}

export class ActionUnprocessableError extends Error {
    constructor(message?: string) {
        super(message ?? "error")
    }
}