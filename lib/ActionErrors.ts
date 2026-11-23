

export class ActionAuthError extends Error {
    constructor(message?: string) {
        super(message ?? "error")
    }
}