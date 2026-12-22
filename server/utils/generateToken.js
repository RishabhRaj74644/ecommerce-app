import jwt from 'jsonwebtoken'

export const generateAccessToken = (userId) => {
    return jwt.sign(
        {id: userId},
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRE}
    )
}

export const generateRefreshToken = (userId) => {
    return jwt.sign(
        {id: userId},
        process.env.JWT_REFRESH_SECRET,
        {expiresIn: process.env.JWT_REFRESH_EXPIRE}
    )
}

// Frontend (Vercel) and backend (Render) are different sites, so production
// needs SameSite=None; Secure for the browser to send the cookie.
const refreshCookieOptions = () => {
    const isProduction = process.env.NODE_ENV === 'production'
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
    }
}

export const setRefreshCookie = (res, token) => {
    res.cookie('refreshToken', token, {
        ...refreshCookieOptions(),
        maxAge: 7 * 24 * 60 * 60 * 1000,
    })
}

export const clearRefreshCookie = (res) => {
    res.clearCookie('refreshToken', refreshCookieOptions())
}