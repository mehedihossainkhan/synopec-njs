import { NextRequest, NextResponse } from 'next/server'
export { default } from "next-auth/middleware"
import jwt from 'jsonwebtoken';
const SECRET_KEY = process.env.JWT_SECRET;

export async function middleware (req){
    const token = req.cookies.get('token');
    const url = req.nextUrl;
    

    if (!token && (
        url.pathname.startsWith('/store/dashboard')

    )) {
        return NextResponse.redirect(new URL('/store/login', req.url))
    }
    if (!token && (
        url.pathname.startsWith('/store/checkout')
    )) {
        return NextResponse.redirect(new URL('/store/login', req.url))
    }

    if (token && (
        url.pathname.startsWith('/store/login')
    )) {
        return NextResponse.redirect(new URL('/store/dashboard', req.url))
    }

    if (token && (
        url.pathname.startsWith('/store/register')
    )) {
        return NextResponse.redirect(new URL('/store/dashboard', req.url))
    }

    if (token && (
        url.pathname.startsWith('/store/forgotpassword')
    )) {
        return NextResponse.redirect(new URL('/store/dashboard', req.url))
    }

}