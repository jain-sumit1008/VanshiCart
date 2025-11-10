import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config({ quiet: true });

// Seller login : /api/seller/login

export const sellerLogin = (req, res) => {

    try {
        const {email , password} = req.body;
// check if email and password are valid
if (password === process.env.Seller_PASSWORD && email === process.env.Seller_EMAIL){ 
        const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '10d'});

        res.cookie('sellerToken', token, {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production', 
        sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'strict',
        maxAge: 10 * 24 * 60 * 60 * 1000, 
        });

        return res.json({success: true, message: 'Seller logged in successfully'})

    } else {
        return res.json({success: false, message: 'Invail Credentials'})

    } 
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message});
    }
}

//Seller isAuth : /api/seller/is-auth
export const isSellerAuth = async (req , res)=>{
    
    try {
        return res.json({success: true});
    } catch (error) {
        console.log(error.message);
        return res.json({success: false, message: error.message});
    }
}

//Seller logout : /api/seller/logout

export const sellerLogout = async (req , res)=>{
    try {
        res.clearCookie('sellerToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });
        return res.json({success: true, message: "Seller logged out successfully"});
    } catch (error) {
        console.log(error.message);
        return res.json({success: false, message: error.message});
    }
}
