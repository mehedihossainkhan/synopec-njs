import bcrypt from 'bcrypt';
import CredentialsProvider from "next-auth/providers/credentials";
import DB from '@/db/db';


export const authOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "email", type: "text" },
                password: {  label: "password", type: "password" }
            },

            async authorize(credentials) {

                try{
                    const user = await DB.user.findFirst({
                        where: {
                            email: credentials.email
                        }
                    });

                    if (!user) {
                        throw new Error('No user found');
                    }

                    const isValid = await bcrypt.compare(credentials.password, user.password);

                    if (!isValid) {
                        throw new Error('Incorrect password');
                    } else {
                        return user;
                    }
                } catch (e) {
                    throw new Error('An error occurred');

                }
            }
        })
    ],

    callbacks : {
        async jwt(token, user) {
            if (user) {
                token.id = user.user_id;
                token.email = user.email;
                token.isadmin = user.isadmin;
            }
            return token;
        },

        async session(session, token) {

            if (token) {
                session.user.id = token.id;
                session.user.email = token.email;
                session.user.isadmin = token.isadmin;
            }
            
            return session;
        }
    },

    pages: {
        signIn : '/store/login',
    },

    session: {
        strategy: 'jwt',
    },

    secret: process.env.JWT_SECRET,

}
