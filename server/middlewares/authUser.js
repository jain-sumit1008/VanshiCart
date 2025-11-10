import jwt from 'jsonwebtoken';


const authUser = (req, res, next) => {

    if (!req.body) {
        req.body = {}; 
    }

    const {token}= req.cookies;
    if(!token){
        return res.json({success: false, message: "Unauthorized Access"});
    }
    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        if(tokenDecode.id) {
            req.body.userId = tokenDecode.id;
        }else{
            return res.json({success: false, message: "Unauthorized Access"});
        }
        next();

    } catch (error) {
        return res.json({success: false, message: error.message});

    }
}
export default authUser;
