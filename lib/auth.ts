type AuthErrorTypeType = "invalid_email" | "invaild_password"

class AuthError extends Error {
    constructor(type: AuthErrorTypeType, message?: string) {
        super(message)
        this.type = type
    }
    type: AuthErrorTypeType
}